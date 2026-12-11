<?php

defined('ABSPATH') or die();

// The "Powered by HtAG" link is off unless the site owner turns it on under Settings > General.
// wordpress.org plugin guideline 10 requires public credit links to be opt-in.

function faf_calculator_register_settings()
{
    register_setting('general', 'faf_calculator_show_credit', array(
        'type' => 'boolean',
        'sanitize_callback' => 'rest_sanitize_boolean',
        'default' => false,
    ));

    add_settings_field('faf_calculator_show_credit', 'Fix and Flip Calculator', 'faf_calculator_credit_field', 'general');
}

add_action('admin_init', 'faf_calculator_register_settings');

function faf_calculator_credit_field()
{
    ?>
    <label for="faf_calculator_show_credit">
        <input type="checkbox" id="faf_calculator_show_credit" name="faf_calculator_show_credit" value="1" <?php checked((bool) get_option('faf_calculator_show_credit')); ?>/>
        Show a "Powered by HtAG" link under the calculator
    </label>
    <?php
}

function faf_calculator_credit_html()
{
    if (!get_option('faf_calculator_show_credit'))
        return '';

    return '<div class="attribution"><small>Powered by <a href="https://www.htag.com.au/" target="_blank" rel="noopener">HtAG Property Investment Platform</a></small></div>';
}

function faf_calculator_settings_link($links)
{
    $url = admin_url('options-general.php#faf_calculator_show_credit');
    array_unshift($links, '<a href="' . esc_url($url) . '">Settings</a>');

    return $links;
}

add_filter('plugin_action_links_' . plugin_basename(FAF_CALCULATOR_PLUGIN_PATH . 'fixandflip.php'), 'faf_calculator_settings_link');
