export const truncateText = (text, maxLength = 150) => {
  if (!text) return '';
  return text.length > maxLength ? `${text.slice(0, maxLength - 1)}...` : text;
};

export const formatMatchScore = (voteAverage) => {
  if (!voteAverage) return '95% Match';
  return `${Math.round(voteAverage * 10)}% Match`;
};

export const getReleaseYear = (item) => {
  const date = item?.release_date || item?.first_air_date;
  return date ? date.split('-')[0] : '2026';
};
