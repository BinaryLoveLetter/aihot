export const formatHotIndex = (index) => {
  if (index >= 10000) {
    return (index / 10000).toFixed(1) + '万';
  }
  return index.toString();
};
