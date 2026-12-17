import { useState } from 'react';
import AttachToggle from '../components/content/ToggleList/AttachToggle';

function AttachToggleSample() {
  const [open, setOpen] = useState(false);

  return <AttachToggle
    open={open}
    openHandler={() => setOpen((previous) => !previous)}
  />;
}

export default AttachToggleSample;