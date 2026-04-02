function TestimonialCard({ testimonial }) {
  return (
    <article className="testimonial-card">
      <p>“{testimonial.quote}”</p>
      <div className="testimonial-author">
        <span>
          <strong>{testimonial.name}</strong>
          <br />
          <small>{testimonial.role}</small>
        </span>
      </div>
    </article>
  )
}

export default TestimonialCard
