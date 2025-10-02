import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Download, FileText, Search, Filter } from 'lucide-react';

const Downloads = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('todas');

  const documents = [
    {
      title: 'Modelo de Procuração Particular',
      description: 'Modelo para outorga de procuração entre particulares',
      category: 'Procuração',
      size: '245 KB',
      format: 'PDF',
      downloadUrl: '#'
    },
    {
      title: 'Checklist para Escritura de Compra e Venda',
      description: 'Lista de documentos necessários para escritura imobiliária',
      category: 'Escritura',
      size: '180 KB',
      format: 'PDF',
      downloadUrl: '#'
    },
    {
      title: 'Requerimento de Certidão',
      description: 'Formulário para solicitação de certidões do cartório',
      category: 'Certidão',
      size: '120 KB',
      format: 'PDF',
      downloadUrl: '#'
    },
    {
      title: 'Declaração de União Estável',
      description: 'Modelo de declaração para reconhecimento de união estável',
      category: 'União Estável',
      size: '156 KB',
      format: 'PDF',
      downloadUrl: '#'
    },
    {
      title: 'Substabelecimento de Procuração',
      description: 'Modelo para transferência de poderes de procuração',
      category: 'Procuração',
      size: '198 KB',
      format: 'PDF',
      downloadUrl: '#'
    },
    {
      title: 'Documentos para Testamento',
      description: 'Lista de documentos necessários para elaboração de testamento',
      category: 'Testamento',
      size: '167 KB',
      format: 'PDF',
      downloadUrl: '#'
    },
    {
      title: 'Formulário de Ata Notarial',
      description: 'Requerimento para solicitação de ata notarial',
      category: 'Ata Notarial',
      size: '201 KB',
      format: 'PDF',
      downloadUrl: '#'
    },
    {
      title: 'Tabela de Emolumentos',
      description: 'Valores atualizados dos serviços notariais',
      category: 'Informações',
      size: '289 KB',
      format: 'PDF',
      downloadUrl: '#'
    }
  ];

  const categories = ['todas', ...new Set(documents.map(doc => doc.category))];

  const filteredDocuments = documents.filter(doc => {
    const matchesSearch = doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doc.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'todas' || doc.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleDownload = (document: any) => {
    // Aqui você implementaria o download real do arquivo
    console.log('Downloading:', document.title);
    alert(`Download iniciado: ${document.title}`);
  };

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Downloads e Modelos</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Baixe modelos de documentos, formulários e guias informativos para 
            facilitar a preparação dos seus documentos antes de comparecer ao cartório.
          </p>
        </div>

        {/* Filtros */}
        <div className="bg-white p-6 rounded-lg shadow-sm mb-8">
          <div className="grid md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Buscar documentos
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  type="text"
                  placeholder="Digite o nome do documento..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Categoria
              </label>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger>
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category === 'todas' ? 'Todas as categorias' : category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Resultados */}
        <div className="mb-6">
          <p className="text-gray-600">
            Mostrando {filteredDocuments.length} de {documents.length} documentos
          </p>
        </div>

        {/* Grid de Documentos */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDocuments.map((document, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <FileText className="w-8 h-8 text-primary flex-shrink-0" />
                  <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                    {document.category}
                  </span>
                </div>
                <CardTitle className="text-lg">{document.title}</CardTitle>
                <CardDescription>{document.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <span>Formato: {document.format}</span>
                  <span>Tamanho: {document.size}</span>
                </div>
                <Button 
                  onClick={() => handleDownload(document)}
                  className="w-full"
                  size="sm"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Baixar Documento
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Caso não encontre resultados */}
        {filteredDocuments.length === 0 && (
          <div className="text-center py-12">
            <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-gray-600 mb-2">Nenhum documento encontrado</h3>
            <p className="text-gray-500">
              Tente ajustar os filtros ou termos de busca para encontrar o documento desejado.
            </p>
          </div>
        )}

        {/* Informações Importantes */}
        <div className="mt-12 bg-primary/5 rounded-lg p-8">
          <h2 className="text-2xl font-bold text-primary mb-6">Informações Importantes</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold mb-3 text-gray-800">📄 Sobre os Modelos</h3>
              <ul className="text-gray-600 space-y-2 text-sm">
                <li>• Os modelos são apenas orientativos</li>
                <li>• Sempre consulte nossa equipe antes de preencher</li>
                <li>• Alguns documentos podem exigir informações específicas</li>
                <li>• Mantenha sempre os documentos atualizados</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-3 text-gray-800">⚠️ Atenção</h3>
              <ul className="text-gray-600 space-y-2 text-sm">
                <li>• Verifique se tem todos os documentos necessários</li>
                <li>• Em caso de dúvidas, entre em contato conosco</li>
                <li>• Os valores podem variar conforme o caso</li>
                <li>• Agendamento prévio é recomendado</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Downloads;