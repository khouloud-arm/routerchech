import { Form, Row, Col } from 'react-bootstrap'
import './filterBy.css'

const FilterByTitle = ({ searchTitle, setSearchTitle, minRating, setMinRating }) => {
  return (
    <div className="filter-wrapper">
      <Row className="align-items-center g-2">
        <Col xs={12} md={8}>
          <Form.Control 
            type="text" 
            placeholder="Search movie by title..."
            value={searchTitle}
            onChange={(e) => setSearchTitle(e.target.value)}
          />
        </Col>
        <Col xs={12} md={4} className="d-flex justify-content-md-end align-items-center">
          <div className="filter-stars" role="radiogroup" aria-label="Minimum rating">
            <button type="button" className={`filter-clear ${minRating === 0 ? 'active' : ''}`} onClick={() => setMinRating(0)} aria-label="All ratings">All</button>
            {[1,2,3,4,5].map((i) => (
              <button
                type="button"
                key={i}
                className={`filter-star ${minRating >= i ? 'filled' : ''}`}
                onClick={() => setMinRating(i)}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setMinRating(i); } }}
                tabIndex={0}
                aria-pressed={minRating >= i}
                aria-label={`${i} and up`}
              >
                ★
              </button>
            ))}
          </div>
        </Col>
      </Row>
    </div>
  )
}

export default FilterByTitle