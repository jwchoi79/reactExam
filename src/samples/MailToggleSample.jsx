import { useState } from 'react';
import MailToggle from '../components/content/ToggleList/MailToggle';

export default function MailToggleSample() {
  const [open, setOpen] = useState(false);

  return <MailToggle
    open={open}
    openHandler={() => setOpen((previous) => !previous)}
  />;
}
