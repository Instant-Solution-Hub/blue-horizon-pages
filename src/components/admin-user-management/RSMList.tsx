import { Pencil, Lock, Unlock } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface RSM {
  id: string;
  name: string;
  email: string;
  phone: string;
  employeeCode: string;
  department: string;
  designation: string;
  region: string;
  managedTerritories: string[];
  isPortalLocked: boolean;
}

interface RSMListProps {
  rsms: RSM[];
  onEdit: (rsm: RSM) => void;
  onLockPortal: (rsm: RSM) => void;
}

const RSMList = ({ rsms, onEdit, onLockPortal }: RSMListProps) => {
  if (!rsms.length) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        No RSMs found. Add one to get started.
      </div>
    );
  }

  return (
    <div className="border rounded-lg overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-muted">
          <tr>
            <th className="text-left p-3">Name</th>
            <th className="text-left p-3">Email</th>
            <th className="text-left p-3">Phone</th>
            <th className="text-left p-3">Employee Code</th>
            {/* <th className="text-left p-3">Region</th> */}
            <th className="text-left p-3">Department</th>
            <th className="text-left p-3">Status</th>
            <th className="text-right p-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {rsms.map((rsm) => (
            <tr key={rsm.id} className="border-t">
              <td className="p-3">{rsm.name}</td>
              <td className="p-3">{rsm.email}</td>
              <td className="p-3">{rsm.phone}</td>
              <td className="p-3">{rsm.employeeCode}</td>
              {/* <td className="p-3">{rsm.region}</td> */}
              <td className="p-3">{rsm.department}</td>
              <td className="p-3">
                <span>{rsm.isPortalLocked}</span>
                <span
                  className={`px-2 py-1 rounded text-xs ${
                    rsm.isPortalLocked
                      ? "bg-red-100 text-red-700"
                      : "bg-green-100 text-green-700"
                  }`}
                >
                  {rsm.isPortalLocked ? "Locked" : "Active"}
                </span>
              </td>
              <td className="p-3 text-right">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onEdit(rsm)}
                >
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onLockPortal(rsm)}
                >
                  {rsm.isPortalLocked ? (
                    <Unlock className="h-4 w-4" />
                  ) : (
                    <Lock className="h-4 w-4" />
                  )}
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default RSMList;