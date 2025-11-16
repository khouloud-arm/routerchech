import React, { useState } from 'react'
import { Button, Form, Modal } from 'react-bootstrap';
import './addMovie.css';


const AddMovie = ({ movieAdd }) => {
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [rate, setRate] = useState(0);
  const [hoverRate, setHoverRate] = useState(0);
  const [trailer, setTrailer] = useState('');
  const [posterUrl, setPosterUrl] = useState('');
  const [posterValid, setPosterValid] = useState(true);

  const handlePosterChange = (e) => {
    const url = e.target.value;
    setPosterUrl(url);
    // assume valid until load error
    setPosterValid(true);
  }

  const handleImageError = () => setPosterValid(false);
  const handleImageLoad = () => setPosterValid(true);

  const handleAdd = () => {
    if (!title.trim() || !posterUrl.trim()) return;
    const newMovie = {
      id: Date.now(),
      title: title.trim(),
      description: description.trim(),
      posterUrl: posterUrl.trim(),
      rate: rate || 0,
      trailer: trailer.trim(),
    };
    if (typeof movieAdd === 'function') movieAdd(newMovie);
    // reset
    setTitle('');
    setDescription('');
    setPosterUrl('');
    setTrailer('');
    setRate(0);
    setHoverRate(0);
    setPosterValid(true);
    setShow(false);
  }

  return (
    <>
      <Button className="addmovie-trigger btn-gradient" onClick={handleShow}>
        + Add Movie
      </Button>

      <Modal
        show={show}
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
        dialogClassName="addmovie-modal"
      >
        <Modal.Header closeButton className="addmovie-modal-header">
          <div>
            <Modal.Title className="addmovie-title">Add your movie</Modal.Title>
            <div className="addmovie-subtitle">Add a movie to your collection — give it a title, poster and rating</div>
          </div>
        </Modal.Header>
        <Modal.Body>
          <Form className="addmovie-form">
            <div className="addmovie-grid">
              <div className="addmovie-fields">
                <Form.Group className="mb-3">
                  <Form.Label>Title</Form.Label>
                  <Form.Control className="input-rounded" type="text" placeholder="ex: Titanic" value={title} onChange={(e)=> setTitle(e.target.value)} />
                </Form.Group>
                <Form.Group className="mb-3" >
                  <Form.Label>Description</Form.Label>
                  <Form.Control className="input-rounded" as="textarea" rows={3} value={description} onChange={(e)=> setDescription(e.target.value)} />
                </Form.Group>

                <Form.Group className="mb-3 rate-group">
                  <Form.Label>Rate</Form.Label>
                  <div className="stars" role="radiogroup" aria-label="Rating">
                    {[1,2,3,4,5].map((i)=> (
                      <button
                        key={i}
                        type="button"
                        className={`star ${ (hoverRate || rate) >= i ? 'filled' : ''}`}
                        onClick={() => setRate(i)}
                        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setRate(i); } }}
                        onMouseEnter={() => setHoverRate(i)}
                        onMouseLeave={() => setHoverRate(0)}
                        tabIndex={0}
                        aria-label={`${i} star`}
                        aria-pressed={rate >= i}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Trailer (embed URL)</Form.Label>
                  <Form.Control className="input-rounded" type="text" placeholder="https://www.youtube.com/embed/VIDEO_ID" value={trailer} onChange={(e) => setTrailer(e.target.value)} />
                  <Form.Text className="text-muted">Use the YouTube embed link (https://www.youtube.com/embed/...)</Form.Text>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Poster URL</Form.Label>
                  <Form.Control className="input-rounded" type="text" placeholder="https://example.com/poster.jpg" value={posterUrl} onChange={handlePosterChange} />
                </Form.Group>
              </div>

              <div className="addmovie-preview">
                <div className="preview-card">
                  {posterUrl.trim() ? (
                    posterValid ? (
                      <img src={posterUrl} alt="poster preview" onError={handleImageError} onLoad={handleImageLoad} />
                    ) : (
                      <div className="preview-error">Image not found</div>
                    )
                  ) : (
                    <div className="preview-placeholder">Poster preview</div>
                  )}
                </div>
              </div>
            </div>

          </Form>

        </Modal.Body>
        <Modal.Footer>
          <Button variant="outline-secondary" onClick={handleClose} className="btn-light-ghost">
            Cancel
          </Button>
          <Button variant="primary" className="btn-gradient" disabled={!title.trim() || !posterUrl.trim()} onClick={handleAdd}>
            Add Movie
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default AddMovie