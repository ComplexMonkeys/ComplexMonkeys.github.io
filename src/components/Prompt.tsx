export const Prompt = ({ command }: { command: string }) => (
  <p className="text-muted">
    <span className="text-accent">$</span> {command}
  </p>
);
