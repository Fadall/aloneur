import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <div className="relative h-screen">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('https://i.pinimg.com/564x/9a/7a/3e/9a7a3e9d592f0fe863e19e4ad51f52b6.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Content */}
      <div className="relative container h-full flex flex-col items-center justify-center text-white text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Le goût de la proximité
        </h1>
        <p className="text-xl md:text-2xl mb-8">
          Commandez local, dégustez exceptionnel
        </p>
        <Button
          variant="outline"
          className="bg-transparent font-bold  text-white border border-white hover:bg-white hover:text-primary transition-all duration-300"
          onClick={() => navigate("/dishes")}
        >
          nos plats
          <ChevronRight className="ml-2" size={20} />
        </Button>
      </div>
    </div>
  );
};

export default Hero;