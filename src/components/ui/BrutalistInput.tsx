export const BrutalistInput = ({ label, ...props }: { label?: string, [key: string]: any }) => (
  <div className="form-group">
    {label && <label>{label}</label>}
    <input {...props} />
  </div>
);
