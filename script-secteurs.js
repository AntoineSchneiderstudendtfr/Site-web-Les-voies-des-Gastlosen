/*
    Projet : Site web Les Voies des Gastlosen
    Fichier : script-secteurs.js
    Auteur : Antoine Schneider
    Date de création : 16 janvier 2026
    Dernière modification : 16 janvier 2026
    Description : Script gérant l'interactivité de la page 
                  secteurs. Gère l'ouverture/fermeture des 
                  zones, l'affichage dynamique des secteurs 
                  et le chargement des voies.
    Compatibilité : ES6+ (Chrome, Firefox, Edge, Safari)
*/

// =============================================
// SÉLECTION DES ÉLÉMENTS DOM
// =============================================

const zoneItems = 
    document.querySelectorAll('.zone-list > li');
const secteurItems = 
    document.querySelectorAll('.secteur-menu li');
const mainContent = 
    document.getElementById('main-content');

// =============================================
// DONNÉES DES SECTEURS
// =============================================

const secteursData = {
    'a1': {
        nom: 'Dent de Combette',
        description: 'Secteur emblématique avec voies ' +
                     'techniques de haute difficulté. ' +
                     'Parois verticales et arêtes exposées.',
        acces: 'Parking Rayes au Sex. 30min de marche.'
    },
    'a2': {
        nom: 'Combette / Corne Aubert',
        description: 'Secteur varié combinant Combette ' +
                     'et Corne Aubert. Bon mélange de ' +
                     'difficultés avec ambiance alpine.',
        acces: 'Parking Combette, 20min de sentier.'
    },
    'a3': {
        nom: 'Corne Aubert Principal',
        description: 'Secteur d\'altitude avec voies ' +
                     'techniques. Rocher de qualité ' +
                     'exceptionnelle.',
        acces: 'Depuis Pertet à Bovets, 35-40min.'
    },
    'b1': {
        nom: 'Pertet à Bovets',
        description: 'Secteur de dalle technique. ' +
                     'Exposition sud, idéal automne et ' +
                     'printemps.',
        acces: 'Parking Gros Mont, 25min de marche.'
    },
    'b2': {
        nom: 'Grat / Prima / Gravière',
        description: 'Zone familiale parfaite pour ' +
                     'l\'initiation. Voies faciles à ' +
                     'intermédiaires.',
        acces: 'Parking Minzelberg, 12-15min facile.'
    },
    'b3': {
        nom: 'Grubenberghütte',
        description: 'Secteur d\'altitude près du refuge. ' +
                     'Voies variées, cadre alpin.',
        acces: 'Parking Minzelberg, 40min + 10min.'
    },
    'c1': {
        nom: 'Grand-Orgue',
        description: 'Secteur incontournable avec parois ' +
                     'verticales. Voies techniques de ' +
                     'niveau intermédiaire.',
        acces: 'Parking Grand-Orgue, 18min de marche.'
    },
    'c2': {
        nom: 'Payat',
        description: 'Face sud dans cadre sauvage. Moins ' +
                     'fréquenté, idéal pour tranquillité.',
        acces: 'Depuis Grand-Orgue, 22-25min.'
    },
    'c3': {
        nom: 'Bire Flue',
        description: 'Secteur exigeant pour confirmés. ' +
                     'Voies de 7a et plus.',
        acces: 'Parking Oben Bire, 35min alpin.'
    },
    'd1': {
        nom: 'Lochgrat Sud',
        description: 'Paroi sud avec voies techniques ' +
                     '6b+ à 7a. Exposition plein sud.',
        acces: 'Parking Oben Bire, 30min.'
    },
    'd2': {
        nom: 'Gross Turm / Hanglüe',
        description: 'Secteur majestueux, voies engagées. ' +
                     'Pour grimpeurs expérimentés.',
        acces: 'Depuis Oben Bire, 40-45min.'
    },
    'd3': {
        nom: 'Hanglüe Nord',
        description: 'Face nord pour aguerris. Voies ' +
                     'longues et soutenues.',
        acces: 'Approche alpine 50min.'
    },
    'e1': {
        nom: 'Glenfiddich',
        description: 'Secteur mythique avec voies 7b-7c+. ' +
                     'Parois déversantes, rocher compact.',
        acces: 'Parking Fahrchâla, 35min soutenue.'
    },
    'e2': {
        nom: 'Glenfiddich Sud',
        description: 'Extension sud du Glenfiddich. ' +
                     'Voies athlétiques hautes difficultés.',
        acces: 'Même accès Glenfiddich + 5-10min.'
    },
    'e3': {
        nom: 'Fahrenchala',
        description: 'Secteur d\'exception, voies les ' +
                     'plus difficiles (jusqu\'à 7c+).',
        acces: 'Parking Fahrchâla, 30min raide.'
    },
    'f1': {
        nom: 'Waldeckspitze Ouest',
        description: 'Face ouest 6b à 7a+. Exposition ' +
                     'ouest, idéal après-midis.',
        acces: 'Parking Fahrchâla, 25min.'
    },
    'f2': {
        nom: 'Waldeckspitze Est',
        description: 'Face est, voies 5c à 7a+. Rocher ' +
                     'exceptionnel, orientation matin.',
        acces: 'Depuis Fahrchâla, 28-30min.'
    },
    'f3': {
        nom: 'Petit/Grand Pouce',
        description: 'Secteur emblématique, voies ' +
                     'techniques 5c à 7b. Décor unique.',
        acces: 'Parking Petit/Gros Mont, 35min.'
    },
    'g1': {
        nom: 'Grat / Col des Moutons',
        description: 'Secteur initiation, voies 4a à 5a. ' +
                     'Zone familiale tranquille.',
        acces: 'Parking Grat, 10-12min facile.'
    },
    'g2': {
        nom: 'Grat Central',
        description: 'Suite du Grat, voies progressives ' +
                     '4a à 5a. Apprentissage idéal.',
        acces: 'Même accès Grat + 5min.'
    },
    'g3': {
        nom: 'Lochgrat Nord / Rüdigenspitze',
        description: 'Très haute difficulté 7a à 8a. ' +
                     'Pour grimpeurs élite.',
        acces: 'Parking Chi Sättel, 45min alpin.'
    }
};

// =============================================
// DONNÉES DES VOIES PAR SECTEUR
// =============================================

const voiesData = {
    'a1': [
        { num: 1, nom: 'Dent Combette - V1', 
          niveau: '7a' },
        { num: 2, nom: 'Dent Combette - V2', 
          niveau: '7a' },
        { num: 3, nom: 'Dent Combette - V3', 
          niveau: '6c' },
        { num: 4, nom: 'Rayes au Sex - V1', 
          niveau: '6b' },
        { num: 5, nom: 'Rayes au Sex - V2', 
          niveau: '6a' }
    ],
    'a2': [
        { num: 1, nom: 'Combette Sud - V1', 
          niveau: '6b' },
        { num: 2, nom: 'Combette Sud - V2', 
          niveau: '3a' },
        { num: 3, nom: 'Corne Aubert', 
          niveau: '5c' },
        { num: 4, nom: 'Combette - V4', 
          niveau: '6c+' }
    ],
    'a3': [
        { num: 1, nom: 'Corne Aubert - Face Nord', 
          niveau: '7a' },
        { num: 2, nom: 'Corne Aubert - Arête', 
          niveau: '6a+' },
        { num: 3, nom: 'Corne Aubert - Dièdre', 
          niveau: '6a' }
    ],
    // Ajouter les autres secteurs...
    'g3': [
        { num: 1, nom: 'Lochgrat Nord - V1', 
          niveau: '7c' },
        { num: 2, nom: 'Lochgrat Nord - V2', 
          niveau: '8a' },
        { num: 3, nom: 'Rüdigenspitze', 
          niveau: '7a' }
    ]
};

// =============================================
// GESTION DES CLICS SUR LES ZONES
// =============================================

for (let i = 0; i < zoneItems.length; i++) {
    let zone = zoneItems[i];
    
    zone.addEventListener('click', (e) => {
        // Ignorer si clic sur un secteur
        if (e.target.closest('.secteur-menu li')) {
            return;
        }
        
        e.stopPropagation();
        
        // Toggle de la zone active
        if (zone.classList.contains('active')) {
            zone.classList.remove('active');
            mainContent.classList.remove('show');
            return;
        }
        
        // Retirer active de toutes les zones
        for (let j = 0; j < zoneItems.length; j++) {
            zoneItems[j].classList.remove('active');
        }
        
        zone.classList.add('active');
        mainContent.classList.remove('show');
        
        // Retirer active des secteurs
        for (let k = 0; k < secteurItems.length; k++) {
            secteurItems[k].classList.remove('active');
        }
    });
}

// =============================================
// GESTION DES CLICS SUR LES SECTEURS
// =============================================

for (let i = 0; i < secteurItems.length; i++) {
    let secteur = secteurItems[i];
    
    secteur.addEventListener('click', (e) => {
        e.stopPropagation();
        
        // Retirer active de tous les secteurs
        for (let j = 0; j < secteurItems.length; j++) {
            secteurItems[j].classList.remove('active');
        }
        
        secteur.classList.add('active');
        
        // Récupérer l'ID du secteur
        const secteurId = 
            secteur.getAttribute('data-secteur');
        const data = secteursData[secteurId];
        const voies = voiesData[secteurId];
        
        // Mettre à jour le contenu
        if (data) {
            document.querySelector(
                '.secteur-image-container h2'
            ).textContent = data.nom;
            
            document.querySelector(
                '.info-box p'
            ).textContent = data.description;
            
            document.querySelector(
                '.access-section p'
            ).textContent = data.acces;
        }
        
        // Mettre à jour la liste des voies
        if (voies) {
            const voiesList = 
                document.getElementById('voies-list');
            voiesList.innerHTML = '';
            
            voies.forEach(voie => {
                const li = document.createElement('li');
                li.innerHTML = `
                    <span>${voie.num}</span>
                    <a href="#">${voie.nom}</a>
                    <span>${voie.niveau}</span>
                `;
                voiesList.appendChild(li);
            });
        }
        
        mainContent.classList.add('show');
    });
}

// =============================================
// LOG DE DÉMARRAGE
// =============================================

console.log('Script secteurs chargé avec succès');
console.log('Zones disponibles:', zoneItems.length);
console.log('Secteurs disponibles:', secteurItems.length);