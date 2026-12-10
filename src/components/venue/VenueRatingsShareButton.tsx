import { FaShareNodes } from "react-icons/fa6";
import { useGetCurrentUser } from "../../api/controllerHooks/useUserController";
import type GroupVenueResult from "../../models/results/GroupVenueResult";
import type RatingOptionResult from "../../models/results/generic/RatingOptionResult";
import type RatingVenueResult from "../../models/results/generic/RatingVenueResult";

interface Props {
  venue: GroupVenueResult | null;
  qualityRatings: RatingVenueResult[];
  costRatings: RatingVenueResult[];
  vibeRatings: RatingVenueResult[];
  qualityOptions: RatingOptionResult[];
  costOptions: RatingOptionResult[];
  vibeOptions: RatingOptionResult[];
}

const ratingLine = (
  label: string,
  ratings: RatingVenueResult[],
  options: RatingOptionResult[],
  userId: string | undefined,
) => {
  const rating = ratings.find((item) => item.userId === userId);
  const selectedOption = options.find(
    (option) => option.optionId === rating?.optionId,
  );
  if (!selectedOption || options.length === 0) return `${label}: Not rated`;

  const ratingCount = options.length;
  const ratingOrder = selectedOption.displayOrder;
  const goodness =
    ratingCount > 1
      ? (ratingCount - ratingOrder) / (ratingCount - 1)
      : 1;
  const filledCount = Math.min(
    ratingCount,
    Math.max(1, Math.round(goodness * ratingCount)),
  );
  const color =
    ratingOrder <= 1
      ? "🟩"
      : ratingOrder >= options.length - 1
        ? "🟥"
        : "🟨";

  return `${label}: ${color.repeat(filledCount)}${"⬛".repeat(
    Math.max(0, ratingCount - filledCount),
  )}`;
};

const VenueRatingsShareButton = ({
  venue,
  qualityRatings,
  costRatings,
  vibeRatings,
  qualityOptions,
  costOptions,
  vibeOptions,
}: Props) => {
  const { data: currentUserData } = useGetCurrentUser();
  const currentUserId = currentUserData?.user?.userId;

  if (!venue) return null;

  const venueUrl = new URL(
    `/group/${encodeURIComponent(venue.groupId)}/manage`,
    window.location.origin,
  );
  venueUrl.searchParams.set("venueId", venue.groupVenueId);
  venueUrl.searchParams.set("venueView", "ratings");

  const message = [
    `My ScranHub ratings for ${venue.venueName}:`,
    ratingLine("Quality", qualityRatings, qualityOptions, currentUserId),
    ratingLine("Cost", costRatings, costOptions, currentUserId),
    ratingLine("Vibe", vibeRatings, vibeOptions, currentUserId),
    `Add yours at ${venueUrl.toString()}`,
  ].join("\n");

  return (
    <a
      href={`https://wa.me/?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Share your ratings for ${venue.venueName} via WhatsApp`}
      title="Share via WhatsApp"
      className="btn btn-link p-1 d-flex align-items-center justify-content-center"
    >
      <FaShareNodes size={20} aria-hidden="true" />
    </a>
  );
};

export default VenueRatingsShareButton;