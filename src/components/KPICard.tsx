interface KPICardProps {
  value: string;
  label: string;
  icon?: React.ReactNode;
}

const KPICard = ({ value, label, icon }: KPICardProps) => {
  return (
    <div 
      className="p-8 md:p-10 text-center group rounded-xl backdrop-blur-sm"
      style={{
        background: 'rgba(0,0,0,0.35)',
        border: '1px solid rgba(255,255,255,0.12)'
      }}
    >
      {icon && (
        <div className="flex justify-center mb-6 text-accent group-hover:scale-110 transition-transform">
          {icon}
        </div>
      )}
      <div 
        className="text-4xl md:text-5xl font-heading font-bold mb-4 drop-shadow-lg"
        style={{ color: '#FFD447' }}
      >
        {value}
      </div>
      <p className="text-gray-300 text-sm md:text-base font-medium">{label}</p>
    </div>
  );
};

export default KPICard;
