import { FaShareNodes } from "react-icons/fa6";
import { useGetCurrentUser } from "../../api/controllerHooks/useUserController";
import { variantForGoodness } from "../../lib/rating.ts";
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
  if (!selectedOption) return null;

  const squareCount = options.length - 1;
  if (squareCount <= 0) return null;

  const sortedOptions = [...options].sort(
    (a, b) => a.displayOrder - b.displayOrder,
  );
  const selectedIndex = sortedOptions.findIndex(
    (option) => option.optionId === selectedOption.optionId,
  );
  const filledCount = squareCount - selectedIndex;
  const ratingRatio = filledCount / squareCount;
  const colorByVariant = {
    success: "🟩",
    warning: "🟨",
    danger: "🟥",
  };
  const color =
    filledCount === 0
      ? "⬛"
      : colorByVariant[variantForGoodness(ratingRatio)];

  return `${label}: ${color.repeat(filledCount)}${"⬛".repeat(
    squareCount - filledCount,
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
  ]
    .filter((line): line is string => line !== null)
    .join("\n");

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