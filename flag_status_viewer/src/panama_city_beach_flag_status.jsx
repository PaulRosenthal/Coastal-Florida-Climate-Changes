import React from 'react';
import FlagStatusCard from './FlagStatusCard';

const PCB_STATUS_URL =
  'https://raw.githubusercontent.com/PaulRosenthal/Panama-City-Beach-Flags-Alexa-Skill/main/current-flag-status.txt';

function CurrentPanamaCityBeachFlagStatus({ refreshKey }) {
  return (
    <FlagStatusCard
      title="Panama City Beach"
      region="Bay County, Florida"
      statusUrl={PCB_STATUS_URL}
      refreshKey={refreshKey}
    />
  );
}

export default CurrentPanamaCityBeachFlagStatus;
