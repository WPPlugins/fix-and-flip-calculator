// Fix and Flip Calculator. One script for the shortcode (no id prefix) and the widget ("widget_" prefix).
(function () {
    'use strict';

    var FIELDS = {
        purchasePrice: 'inputPurchasePrice',
        purchaseClosingCost: 'inputPurchaseClosingCosts',
        saleClosingCost: 'inputSaleClosingCosts',
        saleCommission: 'inputCommission',
        arv: 'inputARV',
        desiredProfit: 'inputDesiredProfit',
        totalRepairs: 'inputRepair',
        monthlyHoldingCost: 'inputHoldingCost',
        holdingTime: 'inputHoldingTime'
    };

    // Reads 575000, 575,000, $575,000, 575 000 and 7%. Anything else (such as "575k" or "7,5") is NaN,
    // so a typo is reported instead of being read as a different number.
    function parseAmount(text) {
        var cleaned = text.replace(/[$%\s]/g, '');
        if (!/^((\d+|\d{1,3}(,\d{3})+)(\.\d*)?|\.\d+)$/.test(cleaned)) {
            return NaN;
        }
        return Number(cleaned.replace(/,/g, ''));
    }

    function money(value) {
        return '$' + value.toLocaleString('en-US');
    }

    function calculate(v) {
        var holdingCost = v.monthlyHoldingCost * v.holdingTime;
        var rehabCost = holdingCost + v.totalRepairs;
        var commission = v.arv * (v.saleCommission / 100);
        var saleCost = commission + v.saleClosingCost;
        var profit = v.arv - (v.purchasePrice + v.purchaseClosingCost) - rehabCost - saleCost;

        return {
            profit: profit,
            maxOffer: v.arv - v.purchaseClosingCost - rehabCost - saleCost - v.desiredProfit,
            expenses: v.arv - profit - v.purchasePrice,
            slices: [v.purchaseClosingCost, v.saleClosingCost, v.totalRepairs, Math.round(commission), holdingCost]
        };
    }

    function createChart(canvas) {
        if (!canvas || !window.Chart) {
            return null;
        }
        return new window.Chart(canvas.getContext('2d'), {
            type: 'doughnut',
            options: {
                maintainAspectRatio: false,
                cutoutPercentage: 25,
                legend: {
                    position: 'bottom'
                },
                title: {
                    display: true,
                    text: 'Fix and Flip Expenses',
                    fontSize: 30,
                    padding: 10,
                    fontColor: 'rgba(95, 91, 255, 1)'
                }
            },
            data: {
                labels: ['Purchase Closing Costs', 'Sale Closing Costs', 'Repair Costs', 'Sales Commission', 'Holding Cost'],
                datasets: [{
                    label: '% of Sales Price',
                    data: [1, 1, 1, 1, 1],
                    backgroundColor: [
                        'rgb(97,245,245)',
                        'rgb(98,195,245)',
                        'rgb(97,147,245)',
                        'rgb(98,96,244)',
                        'rgb(99,49,245)'
                    ],
                    borderWidth: 0
                }]
            }
        });
    }

    function init(prefix) {
        function element(id) {
            return document.getElementById(prefix + id);
        }

        var button = element('calculateflip');
        if (!button) {
            return;
        }
        var chart = createChart(element('flipChart'));

        button.addEventListener('click', function () {
            var values = {};
            var valid = true;

            Object.keys(FIELDS).forEach(function (key) {
                var input = element(FIELDS[key]);
                var bad;
                values[key] = parseAmount(input.value);
                bad = isNaN(values[key]);
                input.classList.toggle('is-invalid', bad);
                input.setAttribute('aria-invalid', bad ? 'true' : 'false');
                valid = valid && !bad;
            });

            element('faf-error').hidden = valid;

            var result = valid ? calculate(values) : null;
            element('est-profit').textContent = result ? money(result.profit) : '$';
            element('max-offer-price').textContent = result ? money(result.maxOffer) : '$';
            element('rehab-plus-expenses').textContent = result ? money(result.expenses) : '$';

            if (result && chart) {
                chart.data.datasets[0].data = result.slices;
                chart.update();
            }
        });
    }

    function start() {
        init('');
        init('widget_');
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', start);
    } else {
        start();
    }
}());
