
/**
 * Retrieves the translation of text.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-i18n/
 */
import { __ } from '@wordpress/i18n';

/**
 * React hook that is used to mark the block wrapper element.
 * It provides all the necessary props like the class name.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-block-editor/#useblockprops
 */
import { useBlockProps, InspectorControls, MediaUpload, MediaUploadCheck } from '@wordpress/block-editor';
import { PanelBody, SelectControl, RangeControl, Button, TextControl, TextareaControl, ColorPicker } from '@wordpress/components';
import { useState } from '@wordpress/element';

/**
 * Lets webpack process CSS, SASS or SCSS files referenced in JavaScript files.
 * Those files can contain any CSS code that gets applied to the editor.
 *
 * @see https://www.npmjs.com/package/@wordpress/scripts#using-css
 */
import './editor.scss';

/**
 * The edit function describes the structure of your block in the context of the
 * editor. This represents what the editor will render when the block is used.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-edit-save/#edit
 *
 * @param {Object} props Block props
 * @return {Element} Element to render.
 */
export default function Edit({ attributes, setAttributes }) {
	const {
		layoutType,
		slides,
		reviews,
		titleFontSize,
		contentFontSize,
		buttonBackgroundColor,
		buttonBorderRadius,
		authorImagePosition
	} = attributes;

	const [currentSlide, setCurrentSlide] = useState(0);
	const [currentReview, setCurrentReview] = useState(0);

	const blockProps = useBlockProps({
		className: `layout-${layoutType}`,
	});

	const updateSlide = (index, field, value) => {
		const newSlides = [...slides];
		newSlides[index] = { ...newSlides[index], [field]: value };
		setAttributes({ slides: newSlides });
	};

	const updateReview = (index, field, value) => {
		const newReviews = [...reviews];
		newReviews[index] = { ...newReviews[index], [field]: value };
		setAttributes({ reviews: newReviews });
	};

	const addSlide = () => {
		const newSlides = [...slides, {
			id: Date.now(),
			image: '',
			title: 'New Slide',
			content: 'Slide content',
			buttonText: 'Learn More',
			buttonUrl: ''
		}];
		setAttributes({ slides: newSlides });
		setCurrentSlide(newSlides.length - 1);
	};

	const addReview = () => {
		const newReviews = [...reviews, {
			id: Date.now(),
			title: 'Great Experience',
			content: 'Review content',
			rating: 5,
			authorImage: '',
			authorName: 'Author Name',
			authorPosition: 'Position'
		}];
		setAttributes({ reviews: newReviews });
		setCurrentReview(newReviews.length - 1);
	};

	const removeSlide = (index) => {
		const newSlides = slides.filter((_, i) => i !== index);
		setAttributes({ slides: newSlides });
		if (currentSlide >= newSlides.length) {
			setCurrentSlide(Math.max(0, newSlides.length - 1));
		}
	};

	const removeReview = (index) => {
		const newReviews = reviews.filter((_, i) => i !== index);
		setAttributes({ reviews: newReviews });
		if (currentReview >= newReviews.length) {
			setCurrentReview(Math.max(0, newReviews.length - 1));
		}
	};

	const renderStars = (rating) => {
		return (
			<div className="star-rating">
				{[1, 2, 3, 4, 5].map((star) => (
					<span key={star} className={star <= rating ? 'star filled' : 'star'}>★</span>
				))}
			</div>
		);
	};

	return (
		<>
			<InspectorControls>
				<PanelBody title={__('Layout Settings', 'telex-dual-slider')}>
					<SelectControl
						label={__('Layout Type', 'telex-dual-slider')}
						value={layoutType}
						options={[
							{ label: __('Standard Slider', 'telex-dual-slider'), value: 'standard' },
							{ label: __('Review Slider', 'telex-dual-slider'), value: 'review' }
						]}
						onChange={(value) => setAttributes({ layoutType: value })}
					/>
				</PanelBody>

				{layoutType === 'standard' && (
					<PanelBody title={__('Standard Slider Settings', 'telex-dual-slider')}>
						<RangeControl
							label={__('Title Font Size', 'telex-dual-slider')}
							value={titleFontSize}
							onChange={(value) => setAttributes({ titleFontSize: value })}
							min={16}
							max={72}
						/>
						<RangeControl
							label={__('Content Font Size', 'telex-dual-slider')}
							value={contentFontSize}
							onChange={(value) => setAttributes({ contentFontSize: value })}
							min={12}
							max={32}
						/>
						<div className="color-picker-wrapper">
							<p>{__('Button Background Color', 'telex-dual-slider')}</p>
							<ColorPicker
								color={buttonBackgroundColor}
								onChangeComplete={(value) => setAttributes({ buttonBackgroundColor: value.hex })}
							/>
						</div>
						<RangeControl
							label={__('Button Border Radius', 'telex-dual-slider')}
							value={buttonBorderRadius}
							onChange={(value) => setAttributes({ buttonBorderRadius: value })}
							min={0}
							max={50}
						/>
					</PanelBody>
				)}

				{layoutType === 'review' && (
					<PanelBody title={__('Review Slider Settings', 'telex-dual-slider')}>
						<SelectControl
							label={__('Author Image Position', 'telex-dual-slider')}
							value={authorImagePosition}
							options={[
								{ label: __('Top of Content', 'telex-dual-slider'), value: 'top' },
								{ label: __('Beside Content', 'telex-dual-slider'), value: 'beside' }
							]}
							onChange={(value) => setAttributes({ authorImagePosition: value })}
						/>
						<RangeControl
							label={__('Title Font Size', 'telex-dual-slider')}
							value={titleFontSize}
							onChange={(value) => setAttributes({ titleFontSize: value })}
							min={16}
							max={72}
						/>
						<RangeControl
							label={__('Content Font Size', 'telex-dual-slider')}
							value={contentFontSize}
							onChange={(value) => setAttributes({ contentFontSize: value })}
							min={12}
							max={32}
						/>
					</PanelBody>
				)}
			</InspectorControls>

			<div {...blockProps}>
				<div className="dual-slider-editor">
					{layoutType === 'standard' && (
						<div className="standard-slider-editor">
							<div className="slide-navigation">
								{slides.map((slide, index) => (
									<Button
										key={slide.id}
										isPrimary={currentSlide === index}
										onClick={() => setCurrentSlide(index)}
									>
										{__('Slide', 'telex-dual-slider')} {index + 1}
									</Button>
								))}
								<Button isSecondary onClick={addSlide}>
									{__('+ Add Slide', 'telex-dual-slider')}
								</Button>
							</div>

							{slides[currentSlide] && (
								<div className="slide-editor">
									<MediaUploadCheck>
										<MediaUpload
											onSelect={(media) => updateSlide(currentSlide, 'image', media.url)}
											allowedTypes={['image']}
											value={slides[currentSlide].image}
											render={({ open }) => (
												<div className="image-upload">
													{slides[currentSlide].image ? (
														<div className="image-preview">
															<img src={slides[currentSlide].image} alt="" />
															<Button isSecondary onClick={open}>
																{__('Change Image', 'telex-dual-slider')}
															</Button>
														</div>
													) : (
														<Button isPrimary onClick={open}>
															{__('Upload Image', 'telex-dual-slider')}
														</Button>
													)}
												</div>
											)}
										/>
									</MediaUploadCheck>

									<TextControl
										label={__('Title', 'telex-dual-slider')}
										value={slides[currentSlide].title}
										onChange={(value) => updateSlide(currentSlide, 'title', value)}
									/>

									<TextareaControl
										label={__('Content', 'telex-dual-slider')}
										value={slides[currentSlide].content}
										onChange={(value) => updateSlide(currentSlide, 'content', value)}
									/>

									<TextControl
										label={__('Button Text', 'telex-dual-slider')}
										value={slides[currentSlide].buttonText}
										onChange={(value) => updateSlide(currentSlide, 'buttonText', value)}
									/>

									<TextControl
										label={__('Button URL', 'telex-dual-slider')}
										value={slides[currentSlide].buttonUrl}
										onChange={(value) => updateSlide(currentSlide, 'buttonUrl', value)}
									/>

									{slides.length > 1 && (
										<Button isDestructive onClick={() => removeSlide(currentSlide)}>
											{__('Remove Slide', 'telex-dual-slider')}
										</Button>
									)}

									<div className="slide-preview" style={{
										fontSize: `${contentFontSize}px`
									}}>
										{slides[currentSlide].image && (
											<img src={slides[currentSlide].image} alt="" />
										)}
										<h2 style={{ fontSize: `${titleFontSize}px` }}>
											{slides[currentSlide].title}
										</h2>
										<p>{slides[currentSlide].content}</p>
										<button
											className="cta-button"
											style={{
												backgroundColor: buttonBackgroundColor,
												borderRadius: `${buttonBorderRadius}px`
											}}
										>
											{slides[currentSlide].buttonText}
										</button>
									</div>
								</div>
							)}
						</div>
					)}

					{layoutType === 'review' && (
						<div className="review-slider-editor">
							<div className="review-navigation">
								{reviews.map((review, index) => (
									<Button
										key={review.id}
										isPrimary={currentReview === index}
										onClick={() => setCurrentReview(index)}
									>
										{__('Review', 'telex-dual-slider')} {index + 1}
									</Button>
								))}
								<Button isSecondary onClick={addReview}>
									{__('+ Add Review', 'telex-dual-slider')}
								</Button>
							</div>

							{reviews[currentReview] && (
								<div className="review-editor">
									<TextControl
										label={__('Title', 'telex-dual-slider')}
										value={reviews[currentReview].title}
										onChange={(value) => updateReview(currentReview, 'title', value)}
									/>

									<TextareaControl
										label={__('Content', 'telex-dual-slider')}
										value={reviews[currentReview].content}
										onChange={(value) => updateReview(currentReview, 'content', value)}
									/>

									<RangeControl
										label={__('Star Rating', 'telex-dual-slider')}
										value={reviews[currentReview].rating}
										onChange={(value) => updateReview(currentReview, 'rating', value)}
										min={1}
										max={5}
									/>

									<MediaUploadCheck>
										<MediaUpload
											onSelect={(media) => updateReview(currentReview, 'authorImage', media.url)}
											allowedTypes={['image']}
											value={reviews[currentReview].authorImage}
											render={({ open }) => (
												<div className="image-upload">
													{reviews[currentReview].authorImage ? (
														<div className="image-preview">
															<img src={reviews[currentReview].authorImage} alt="" />
															<Button isSecondary onClick={open}>
																{__('Change Author Image', 'telex-dual-slider')}
															</Button>
														</div>
													) : (
														<Button isPrimary onClick={open}>
															{__('Upload Author Image', 'telex-dual-slider')}
														</Button>
													)}
												</div>
											)}
										/>
									</MediaUploadCheck>

									<TextControl
										label={__('Author Name', 'telex-dual-slider')}
										value={reviews[currentReview].authorName}
										onChange={(value) => updateReview(currentReview, 'authorName', value)}
									/>

									<TextControl
										label={__('Author Position', 'telex-dual-slider')}
										value={reviews[currentReview].authorPosition}
										onChange={(value) => updateReview(currentReview, 'authorPosition', value)}
									/>

									{reviews.length > 1 && (
										<Button isDestructive onClick={() => removeReview(currentReview)}>
											{__('Remove Review', 'telex-dual-slider')}
										</Button>
									)}

									<div className={`review-preview author-${authorImagePosition}`} style={{
										fontSize: `${contentFontSize}px`
									}}>
										<div className="review-content">
											<h3 style={{ fontSize: `${titleFontSize}px` }}>
												{reviews[currentReview].title}
											</h3>
											{renderStars(reviews[currentReview].rating)}
											<p>{reviews[currentReview].content}</p>
										</div>
										<div className="review-author">
											{reviews[currentReview].authorImage && (
												<img src={reviews[currentReview].authorImage} alt="" className="author-image" />
											)}
											<div className="author-info">
												<strong>{reviews[currentReview].authorName}</strong>
												<span>{reviews[currentReview].authorPosition}</span>
											</div>
										</div>
									</div>
								</div>
							)}
						</div>
					)}
				</div>
			</div>
		</>
	);
}
