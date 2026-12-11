<?php

/*
Plugin Name: Fix and Flip Calculator
Description: Shortcode and Widget for Fix and Flip Calculator
Version: 1.1.0
Requires at least: 5.7
Requires PHP: 7.3
Author: HtAG Analytics
Author URI: https://www.htag.com.au
*/

defined('ABSPATH') or die('Hey, that\s a human free area!!!');

define('FAF_CALCULATOR_VERSION', '1.1.0');
define('FAF_CALCULATOR_PLUGIN_PATH', plugin_dir_path(__FILE__));
define('FAF_CALCULATOR_PLUGIN_URL', plugin_dir_url(__FILE__));

require_once FAF_CALCULATOR_PLUGIN_PATH . 'includes/settings.php';


if (!class_exists('FixAndFlipCalculator')) {

    require_once FAF_CALCULATOR_PLUGIN_PATH . 'includes/calculator.php';

    new FixAndFlipCalculator();

}
