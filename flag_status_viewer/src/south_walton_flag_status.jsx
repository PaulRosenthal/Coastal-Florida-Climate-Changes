import React from 'react';
import FlagStatusCard from './FlagStatusCard';

const SOUTH_WALTON_STATUS_URL =
  'https://raw.githubusercontent.com/PaulRosenthal/South-Walton-Beach-Flags-Alexa-Skill/main/current-flag-status.txt';

function CurrentSouthWaltonFlagStatus({ refreshKey }) {
  return (
    <FlagStatusCard
      title="South Walton County"
      region="30A • Walton County, Florida"
      statusUrl={SOUTH_WALTON_STATUS_URL}
      refreshKey={refreshKey}
    />
  );
}

export default CurrentSouthWaltonFlagStatus;
