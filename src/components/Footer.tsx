import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, MapPin, Phone, Mail, Clock, Facebook, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo e Descrição */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Building2 className="w-8 h-8 text-secondary" />
              <div>
                <div className="text-xl font-bold">4º Ofício de Notas</div>
                <div className="text-sm text-gray-400">Distrito Federal</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm">
              Prestando serviços notariais com excelência, segurança e agilidade para toda a população do Distrito Federal.
            </p>
          </div>

          {/* Links Rápidos */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Links Rápidos</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/cartorio" className="text-gray-400 hover:text-secondary transition-colors">O Cartório</Link></li>
              <li><Link to="/servicos" className="text-gray-400 hover:text-secondary transition-colors">Serviços</Link></li>
              <li><Link to="/agendamento" className="text-gray-400 hover:text-secondary transition-colors">Agendamento</Link></li>
              <li><Link to="/downloads" className="text-gray-400 hover:text-secondary transition-colors">Downloads</Link></li>
              <li><Link to="/faq" className="text-gray-400 hover:text-secondary transition-colors">FAQ</Link></li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contato</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-secondary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-gray-400">Sepn Quadra 504 norte</p>
                  <p className="text-gray-400">Ed. Mariana, bloco C - Brasília/DF</p>
                  <p className="text-gray-400">CEP: 70930-523</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-secondary" />
                <span className="text-gray-400">(61) 3038-2500</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-secondary" />
                <span className="text-gray-400">contato@4oficiodenotas.com.br</span>
              </div>
            </div>
          </div>

          {/* Horário e Redes */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Atendimento</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-secondary" />
                <div>
                  <p className="text-gray-400">Segunda a Sexta</p>
                  <p className="text-gray-400">9h às 17h</p>
                </div>
              </div>
              <div className="pt-4">
                <h4 className="font-medium mb-2">Redes Sociais</h4>
                <div className="flex space-x-4">
                  <a href="#" className="text-gray-400 hover:text-secondary transition-colors">
                    <Facebook className="w-5 h-5" />
                  </a>
                  <a href="#" className="text-gray-400 hover:text-secondary transition-colors">
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a href="#" className="text-gray-400 hover:text-secondary transition-colors">
                    <Linkedin className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2024 4º Ofício de Notas do Distrito Federal. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;