export const mapErrorToMessage = (errorCode) => {
  switch (errorCode) {
    case 401:
      return "Session expired. Please reconnect TikTok Ads.";
    case 403:
      return "TikTok Ads not available in your region (Geo restriction).";
    case 400:
      return "Invalid Music ID. Please check and try again.";
    default:
      return "Something went wrong. Please try again.";
  }
};
