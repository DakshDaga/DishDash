import { Radio } from "lucide-react";
import Badge from "../../../components/ui/Badge";

export default function LiveStatusBadge({ connected }) {
  return (
    <Badge variant={connected ? "green" : "muted"}>
      <Radio className="h-3.5 w-3.5" aria-hidden="true" />
      {connected ? "Live sync active" : "Connecting"}
    </Badge>
  );
}

