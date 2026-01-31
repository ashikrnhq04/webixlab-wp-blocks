<?php
// This file is generated. Do not modify it manually.
return array(
	'dynamic-slider' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'webixlab/dynamic-slider',
		'version' => '0.1.0',
		'title' => 'Dynamic Slider',
		'category' => 'media',
		'icon' => 'slides',
		'description' => 'A versatile slider with dynamic content.',
		'example' => array(
			
		),
		'attributes' => array(
			'layoutType' => array(
				'type' => 'string',
				'default' => 'standard'
			),
			'slides' => array(
				'type' => 'array',
				'default' => array(
					array(
						'id' => 1,
						'image' => '',
						'title' => 'Slide Title',
						'content' => 'Slide content goes here.',
						'buttonText' => 'Learn More',
						'buttonUrl' => ''
					)
				)
			),
			'reviews' => array(
				'type' => 'array',
				'default' => array(
					array(
						'id' => 1,
						'title' => 'Great Experience',
						'content' => 'This is an amazing product!',
						'rating' => 5,
						'authorImage' => '',
						'authorName' => 'John Doe',
						'authorPosition' => 'CEO, Company'
					)
				)
			),
			'titleFontSize' => array(
				'type' => 'number',
				'default' => 32
			),
			'contentFontSize' => array(
				'type' => 'number',
				'default' => 16
			),
			'buttonBackgroundColor' => array(
				'type' => 'string',
				'default' => '#0073aa'
			),
			'buttonBorderRadius' => array(
				'type' => 'number',
				'default' => 4
			),
			'authorImagePosition' => array(
				'type' => 'string',
				'default' => 'top'
			)
		),
		'supports' => array(
			'html' => false,
			'align' => array(
				'wide',
				'full'
			)
		),
		'textdomain' => 'webixlab-dynamic-slider',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'viewScript' => 'file:./view.js'
	),
	'review-slider' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'webixlab/review-slider',
		'version' => '0.1.0',
		'title' => 'Review Slider',
		'category' => 'design',
		'icon' => 'slides',
		'description' => 'A versatile slider with review layouts.',
		'example' => array(
			
		),
		'attributes' => array(
			'layoutType' => array(
				'type' => 'string',
				'default' => 'standard'
			),
			'slides' => array(
				'type' => 'array',
				'default' => array(
					array(
						'id' => 1,
						'image' => '',
						'title' => 'Slide Title',
						'content' => 'Slide content goes here.',
						'buttonText' => 'Learn More',
						'buttonUrl' => ''
					)
				)
			),
			'reviews' => array(
				'type' => 'array',
				'default' => array(
					array(
						'id' => 1,
						'title' => 'Great Experience',
						'content' => 'This is an amazing product!',
						'rating' => 5,
						'authorImage' => '',
						'authorName' => 'John Doe',
						'authorPosition' => 'CEO, Company'
					)
				)
			),
			'titleFontSize' => array(
				'type' => 'number',
				'default' => 32
			),
			'contentFontSize' => array(
				'type' => 'number',
				'default' => 16
			),
			'buttonBackgroundColor' => array(
				'type' => 'string',
				'default' => '#0073aa'
			),
			'buttonBorderRadius' => array(
				'type' => 'number',
				'default' => 4
			),
			'authorImagePosition' => array(
				'type' => 'string',
				'default' => 'top'
			)
		),
		'supports' => array(
			'html' => false,
			'align' => array(
				'wide',
				'full'
			)
		),
		'textdomain' => 'webixlab-review-slider',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'viewScript' => 'file:./view.js'
	)
);
