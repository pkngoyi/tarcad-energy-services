interface KPICardProps {
  value: string;
  label: string;
  icon?: React.ReactNode;
}

const KPICard = ({ value, label, icon }: KPICardProps) => {
  return (
    <div className="card-industrial p-6 text-center group bg-card/90 backdrop-blur-sm">
      {icon && (
        <div className="flex justify-center mb-4 text-accent group-hover:scale-110 transition-transform">
          {icon}
        </div>
      )}
      <div className="gradient-text text-4xl md:text-5xl font-heading font-bold mb-2 drop-shadow-lg">
        {value}
      </div>
      <p className="text-foreground/90 text-sm md:text-base font-medium">{label}</p>
    </div>
  );
};

export default KPICard;
