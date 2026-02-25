import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface TodoInputProps {
  value: string;
  onChange: (value: string) => void;
  onAdd: () => void;
}

export function TodoInput({ value, onChange, onAdd }: TodoInputProps) {
  return (
    <div className="flex gap-2">
      <Input
        placeholder="Enter todo"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && onAdd()}
      />
      <Button onClick={onAdd}>Add</Button>
    </div>
  );
}
