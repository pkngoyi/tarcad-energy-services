interface KPICardProps {
  value: string;
  label: string;
  icon?: React.ReactNode;
}

const KPICard = ({ value, label, icon }: KPICardProps) => {
  return (
    <div className="card-industrial p-6 text-center group">
      {icon && (
        <div className="flex justify-center mb-4 text-accent group-hover:scale-110 transition-transform">
          {icon}
        </div>
      )}
      <div className="gradient-text text-4xl md:text-5xl font-heading font-bold mb-2">
        {value}
      </div>
      <p className="text-muted-foreground text-sm md:text-base">{label}</p>
    </div>
  );
};

export default KPICard;
