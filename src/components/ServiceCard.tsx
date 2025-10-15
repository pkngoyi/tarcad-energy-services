import { LucideIcon } from "lucide-react";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  features?: string[];
  image?: string;
}

const ServiceCard = ({ title, description, icon: Icon, features, image }: ServiceCardProps) => {
  return (
    <div className="card-industrial overflow-hidden h-full">
      {image && (
        <div className="w-full h-48 overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            style={{ filter: 'saturate(0.8)' }}
          />
        </div>
      )}
      <div className="p-8">
        <div className="flex items-center space-x-4 mb-4">
          <div className="p-3 bg-accent/10 rounded-lg">
            <Icon className="h-8 w-8 text-accent" />
          </div>
          <h3 className="font-heading text-2xl font-bold">{title}</h3>
        </div>
        <p className="text-muted-foreground mb-6">{description}</p>
        {features && (
          <ul className="space-y-2">
            {features.map((feature, index) => (
              <li key={index} className="flex items-start space-x-2">
                <span className="text-accent mt-1">▸</span>
                <span className="text-sm text-muted-foreground">{feature}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default ServiceCard;
