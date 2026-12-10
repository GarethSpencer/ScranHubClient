import Modal from "react-bootstrap/Modal";
import Spinner from "react-bootstrap/Spinner";
import type GroupVenueResult from "../../models/results/GroupVenueResult";
import type RatingVenueResult from "../../models/results/generic/RatingVenueResult";
import type RatingOptionResult from "../../models/results/generic/RatingOptionResult";
import VenueBreakdownBody from "./VenueBreakdownBody";
import VenueRatingsShareButton from "./VenueRatingsShareButton";

interface Props {
  venue: GroupVenueResult | null;
  qualityRatings: RatingVenueResult[];
  costRatings: RatingVenueResult[];
  vibeRatings: RatingVenueResult[];
  qualityOptions: RatingOptionResult[];
  costOptions: RatingOptionResult[];
  vibeOptions: RatingOptionResult[];
  isLoading: boolean;
  onClose: () => void;
}

const VenueBreakdownModal = ({
  venue,
  qualityRatings,
  costRatings,
  vibeRatings,
  qualityOptions,
  costOptions,
  vibeOptions,
  isLoading,
  onClose,
}: Props) => (
  <Modal
    show={venue !== null}
    onHide={onClose}
    scrollable
    centered
    dialogClassName="group-venue-modal"
  >
    <Modal.Header closeButton>
      <div className="d-flex flex-grow-1 align-items-center justify-content-between me-2">
        <Modal.Title as="h2">
          {venue ? `Ratings: ${venue.venueName}` : "Ratings"}
        </Modal.Title>
        <VenueRatingsShareButton
          venue={venue}
          qualityRatings={qualityRatings}
          costRatings={costRatings}
          vibeRatings={vibeRatings}
          qualityOptions={qualityOptions}
          costOptions={costOptions}
          vibeOptions={vibeOptions}
        />
      </div>
    </Modal.Header>
    <Modal.Body>
      {isLoading ? (
        <div className="text-center py-4">
          <Spinner animation="border" role="status">
            <span className="visually-hidden">Loading…</span>
          </Spinner>
        </div>
      ) : (
        <VenueBreakdownBody
          qualityRatings={qualityRatings}
          costRatings={costRatings}
          vibeRatings={vibeRatings}
          qualityOptions={qualityOptions}
          costOptions={costOptions}
          vibeOptions={vibeOptions}
        />
      )}
    </Modal.Body>
  </Modal>
);

export default VenueBreakdownModal;
