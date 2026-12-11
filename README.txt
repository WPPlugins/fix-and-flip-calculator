=== Real Estate Fix & Flip Calculator ===
Contributors: oxwalor
Tags: fix and flip, house flipping, real estate calculator, renovation calculator, property investment
Requires at least: 5.7
Requires PHP: 7.3
Tested up to: 7.2
Stable tag: 1.1.0
License: GPLv2 or later
License URI: http://www.gnu.org/licenses/gpl-2.0.html

A free fix and flip calculator for your site. Visitors see profit, maximum offer price and costs before buying a property to renovate and sell.

== Description ==

Add a fix and flip calculator to your website with one shortcode.

Your visitors enter the purchase price, the renovation and selling costs, and what they expect to sell for. The calculator shows:

* the estimated profit
* the most they can offer and still make the profit they want
* the total renovation and other expenses
* a chart of where the money goes

It suits real estate agents, buyer's agents and property investment websites.

= Features =

* Add it to any page or post with the `[FaF_calculator]` shortcode
* Add it to a sidebar or footer with the widget, if your theme has widgets
* Works on phones and desktops
* Reads amounts typed with commas, such as 575,000
* Loads its files only on the pages that show it
* Calculates in the visitor's browser, so nothing they type is sent anywhere
* Free, with no account or sign-up
* No credit link on your site unless you turn it on

= More calculators =

HtAG Analytics has more free calculators for Australian property:

* [Renovate and sell calculator](https://www.htag.com.au/renovate-and-sell-calculator/), a more detailed version of this one
* [Stamp duty calculator](https://www.htag.com.au/calculators/stamp-duty-calculator/)
* [Borrowing power calculator](https://www.htag.com.au/calculators/borrowing-power-calculator/)
* [Mortgage repayment calculator](https://www.htag.com.au/calculators/mortgage-repayment-calculator/)

== Installation ==

1. In your WordPress dashboard, go to Plugins, add a new plugin and search for "Fix and Flip Calculator".
2. Install and activate it.
3. Add a Shortcode block to any page or post and type `[FaF_calculator]`.
4. Or, if your theme has widgets, go to Appearance, then Widgets, and add "Fix and Flip Calculator".

== Frequently Asked Questions ==

= How do I add the calculator to a page or post? =

Add a Shortcode block and type `[FaF_calculator]`. The shortcode works once on each page.

= How do I add it to a sidebar or footer? =

If your theme has widgets, go to Appearance, then Widgets, and add "Fix and Flip Calculator". Block themes have no Widgets screen, so use the shortcode with those.

= How is the profit worked out? =

It is the after repair value (what you expect to sell for), less the purchase price, purchase closing costs, repairs, holding costs, agent commission and sale closing costs.

= What is the maximum offer price? =

The most you could pay for the property and still make your desired profit.

= Can I show a "Powered by HtAG" link? =

Yes. It is off unless you tick the box under Settings, then General.

= Will it slow down my site? =

Its files load only on the pages that show the calculator.

= What is fixing and flipping? =

Buying a property, renovating it to add value, and selling it for a profit.

== Screenshots ==

1. The calculator on a page, with results
2. On a phone: your figures and the results
3. Adding the calculator to a page with the shortcode
4. Adding it to a footer or sidebar with the widget
5. The widget in a site's footer
6. The optional "Powered by HtAG" link, off unless you tick it

== Changelog ==

= 1.1.0 =

* Fixed: the calculator did not work on block themes.
* Fixed: the widget showed HTML code on the page.
* Fixed: the widget's example figures showed a large loss. It now uses the same figures as the shortcode.
* Fixed: amounts typed with commas gave wrong results. Empty or unreadable boxes now show a message.
* Fixed: the chart library loaded on every page. It now loads only where the calculator appears.
* Changed: the "Powered by HtAG" link is now off by default. You can turn it on under Settings > General.

= 1.0.3 =

* Updated CSS to be compatible with a typical WordPress website

= 1.0.2 =

* Updated Chart.js and Bootstrap libraries

= 1.0.1 =

* Addressed WordPress team review comments

= 1.0.0 =

* Initial release

== Upgrade Notice ==

= 1.1.0 =

Fixes the calculator on block themes, the sidebar widget, and wrong results from amounts typed with commas. The "Powered by HtAG" link is now off by default.
