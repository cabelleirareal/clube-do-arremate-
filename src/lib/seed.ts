import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from './firebase';

export async function seedInitialData() {
  const propertiesRef = collection(db, 'properties');
  const dossiersRef = collection(db, 'dossiers');

  const properties = [
    {
      title: 'Apartamento 120m² - Jardins, São Paulo',
      type: 'Apartamento',
      address: 'Al. Santos, 1450 - Ap 122',
      city: 'São Paulo',
      state: 'SP',
      imageUrl: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      processNumber: '1002458-92.2021.8.26.0100',
      court: '2ª Vara Cível - Foro Central SP',
      startingBid: 850000,
      marketValue: 1650000,
      auctionEndDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 5).toISOString(),
      status: 'OPEN',
      strategicScore: 82
    },
    {
      title: 'Casa de Condomínio - Alphaville',
      type: 'Casa',
      address: 'Al. das Flores, 450 - Cond. Residencial 1',
      city: 'Barueri',
      state: 'SP',
      imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      processNumber: '1005678-12.2022.8.26.0068',
      court: '1ª Vara Cível - Barueri',
      startingBid: 1250000,
      marketValue: 2100000,
      auctionEndDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 10).toISOString(),
      status: 'OPEN',
      strategicScore: 75
    }
  ];

  for (const prop of properties) {
    const docRef = await addDoc(propertiesRef, prop);
    
    // Add corresponding dossier
    await addDoc(dossiersRef, {
      propertyId: docRef.id,
      summary: `Imóvel localizado em região de alta valorização...`,
      strategicScore: prop.strategicScore,
      viabilityLabel: prop.strategicScore > 80 ? 'ALTO_POTENCIAL' : 'VIAVEL',
      recommendedMaxBid: prop.startingBid * 1.3,
      recommendationText: `Recomendamos aguardar a 2ª Praça para maximizar o desconto...`,
      legalAnalysis: {
        nature: 'Execução de Título Extrajudicial',
        plaintiff: 'Banco Itaú S.A.',
        defendant: 'João da Silva',
        liens: ['Hipoteca Bancária'],
        debts: ['IPTU', 'Condomínio'],
        vacancyFeasibility: 'Alta'
      },
      riskAnalysis: {
        legal: 15,
        occupancy: 30,
        financial: 10,
        overall: 18
      },
      createdAt: serverTimestamp()
    });
  }
}
