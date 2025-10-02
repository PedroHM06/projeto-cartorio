import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Building2 } from 'lucide-react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';

const HeroBanner = () => {
  const plugin = React.useRef(
    Autoplay({ delay: 4000, stopOnInteraction: true })
  );

  const brasiliaImages = [
    {
      src: 'public\img\congresso-nacional-cke.jpg',
      alt: 'Ponte JK - Brasília',
      title: 'Ponte Juscelino Kubitschek'
    },
    {
      src: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
      alt: 'Congresso Nacional - Brasília',
      title: 'Congresso Nacional'
    },
    {
      src: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
      alt: 'Catedral de Brasília',
      title: 'Catedral de Brasília'
    },
    {
      src: 'https://images.unsplash.com/photo-1493397212122-2b85dda8106b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
      alt: 'Arquitetura Modernista de Brasília',
      title: 'Arquitetura Modernista'
    }
  ];

  return (
    <section className="relative h-[80vh] overflow-hidden">
      <Carousel
        plugins={[plugin.current]}
        className="w-full h-full"
        onMouseEnter={plugin.current.stop}
        onMouseLeave={plugin.current.reset}
      >
        <CarouselContent className="h-full">
          {brasiliaImages.map((image, index) => (
            <CarouselItem key={index} className="h-full">
              <div className="relative h-full">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-primary/60" />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-4" />
        <CarouselNext className="right-4" />
      </Carousel>

      {/* Conteúdo sobreposto */}
      <div className="absolute inset-0 flex items-center justify-center z-10">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fade-in-up text-white">
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                4º Ofício de Notas
                <span className="block text-secondary">Distrito Federal</span>
              </h1>
              <p className="text-xl text-blue-100 leading-relaxed">
                Prestando serviços notariais com excelência, segurança e agilidade 
                para toda a população do Distrito Federal há mais de 30 anos.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
                  <Link to="/agendamento">
                    Agendar Atendimento
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="border-white text-primary hover:bg-secondary hover:text-primary">
                  <Link to="/servicos">Nossos Serviços</Link>
                </Button>
              </div>
            </div>
            
            <div className="relative">
              <div className="w-full h-96 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20 flex items-center justify-center">
                <div className="text-center text-white">
                  <Building2 className="w-24 h-24 mx-auto mb-4 text-secondary" />
                  <h3 className="text-2xl font-semibold mb-2">Modernidade e Tradição</h3>
                  <p className="text-blue-100">Inspirados na arquitetura de Brasília</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Indicadores */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2 z-10">
        {brasiliaImages.map((_, index) => (
          <div
            key={index}
            className="w-2 h-2 rounded-full bg-white/50 animate-pulse"
          />
        ))}
      </div>
    </section>
  );
};

export default HeroBanner;