
/**
 * React hook that is used to mark the block wrapper element.
 * It provides all the necessary props like the class name.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-block-editor/#useblockprops
 */
import { useBlockProps } from '@wordpress/block-editor';

/**
 * The save function defines the way in which the different attributes should
 * be combined into the final markup, which is then serialized by the block
 * editor into `post_content`.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-edit-save/#save
 *
 * @param {Object} props Block props
 * @return {Element} Element to render.
 */
export default function save({ attributes }) {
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

	const blockProps = useBlockProps.save({
		className: `dual-slider layout-${layoutType}`,
	});

	const renderStars = (rating) => {
		const stars = [];
		for (let i = 1; i <= 5; i++) {
			stars.push(
				<span key={i} className={i <= rating ? 'star filled' : 'star'}>★</span>
			);
		}
		return <div className="star-rating">{stars}</div>;
	};

	return (
		<div {...blockProps}>
			{layoutType === 'standard' ? (
				<div className="slider-container standard-slider">
					<div className="slider-wrapper">
						{slides.map((slide, index) => (
							<div
								key={slide.id}
								className={`slide ${index === 0 ? 'active' : ''}`}
								data-slide-index={index}
							>
								{slide.image && (
									<div className="slide-image">
										<img src={slide.image} alt={slide.title} />
									</div>
								)}
								<div className="slide-content">
									<h2
										className="slide-title"
										style={{ fontSize: `${titleFontSize}px` }}
									>
										{slide.title}
									</h2>
									<p
										className="slide-text"
										style={{ fontSize: `${contentFontSize}px` }}
									>
										{slide.content}
									</p>
									{slide.buttonText && (
										<a
											href={slide.buttonUrl || '#'}
											className="slide-button"
											style={{
												backgroundColor: buttonBackgroundColor,
												borderRadius: `${buttonBorderRadius}px`
											}}
										>
											{slide.buttonText}
										</a>
									)}
								</div>
							</div>
						))}
					</div>
					{slides.length > 1 && (
						<>
							<button className="slider-nav prev" aria-label="Previous slide">‹</button>
							<button className="slider-nav next" aria-label="Next slide">›</button>
							<div className="slider-dots">
								{slides.map((_, index) => (
									<button
										key={index}
										className={`dot ${index === 0 ? 'active' : ''}`}
										data-slide={index}
										aria-label={`Go to slide ${index + 1}`}
									></button>
								))}
							</div>
						</>
					)}
				</div>
			) : (
				<div className="slider-container review-slider">
					<div className="slider-wrapper">
						{reviews.map((review, index) => (
							<div
								key={review.id}
								className={`review ${index === 0 ? 'active' : ''} author-position-${authorImagePosition}`}
								data-slide-index={index}
							>
								<div className="review-content">
									<h3
										className="review-title"
										style={{ fontSize: `${titleFontSize}px` }}
									>
										{review.title}
									</h3>
									{renderStars(review.rating)}
									<p
										className="review-text"
										style={{ fontSize: `${contentFontSize}px` }}
									>
										{review.content}
									</p>
								</div>
								<div className="review-author">
									{review.authorImage && (
										<img
											src={review.authorImage}
											alt={review.authorName}
											className="author-image"
										/>
									)}
									<div className="author-info">
										<strong className="author-name">{review.authorName}</strong>
										<span className="author-position">{review.authorPosition}</span>
									</div>
								</div>
							</div>
						))}
					</div>
					{reviews.length > 1 && (
						<>
							<button className="slider-nav prev" aria-label="Previous review">‹</button>
							<button className="slider-nav next" aria-label="Next review">›</button>
							<div className="slider-dots">
								{reviews.map((_, index) => (
									<button
										key={index}
										className={`dot ${index === 0 ? 'active' : ''}`}
										data-slide={index}
										aria-label={`Go to review ${index + 1}`}
									></button>
								))}
							</div>
						</>
					)}
				</div>
			)}
		</div>
	);
}
