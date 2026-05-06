import { useScrollReveal } from '../hooks/useScrollReveal';
import './AboutPage.css';

export default function AboutPage() {
  const editoRef = useScrollReveal();
  const storyRef = useScrollReveal({ stagger: 150 });
  const gardenRef = useScrollReveal();

  return (
    <div className="about-page">
      {/* ─── Editorial Opening ─── */}
      <section className="about-editorial" ref={editoRef}>
        <div className="about-edito-img reveal">
          <img
            src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1000&q=80"
            alt="Restaurant garden tropical"
            className="img-treatment"
          />
        </div>
        <div className="about-edito-text reveal">
          <p className="label-category" style={{ color: '#C9A84C', marginBottom: 16 }}>Notre histoire</p>
          <h1 className="section-title" style={{ marginBottom: 24 }}>
            Là où la gastronomie rencontre l'âme togolaise
          </h1>
          <p className="about-body">
            Le Gourmet est né d'une conviction simple : Lomé mérite une table qui allie exigence culinaire
            et chaleur africaine. Au c&oelig;ur du Quartier de la Caisse, notre restaurant accueille
            celles et ceux qui cherchent plus qu'un repas — une expérience.
          </p>
          <p className="about-body">
            Chaque plat est pensé comme un dialogue entre les techniques de la haute gastronomie française
            et les saveurs vibrantes du Togo. Nos produits sont sélectionnés avec soin, nos sauces mijotent
            lentement, et nos assiettes sont dressées avec la précision d'un artisan.
          </p>
        </div>
      </section>

      {/* ─── Story Blocks ─── */}
      <section className="about-story" ref={storyRef}>
        <div className="story-block reveal">
          <h2 className="section-title">La vision</h2>
          <p className="about-body">
            Notre chef puise dans un répertoire qui va du carpaccio de thon aux souris d'agneau confites,
            en passant par des créations qui célèbrent les épices et produits locaux. La carte change
            au fil des saisons et des arrivages, toujours guidée par la fraîcheur et la qualité.
          </p>
        </div>
        <div className="story-block reveal">
          <h2 className="section-title">La cave</h2>
          <p className="about-body">
            Plus de 200 références de vins et whiskies composent notre cave. Des Bordeaux aux vins
            sud-africains, des single malts écossais aux raretés japonaises — notre sommelier vous guide
            vers l'accord parfait, que ce soit un verre au bar ou une bouteille pour la table.
          </p>
        </div>
        <div className="story-block reveal">
          <h2 className="section-title">L'équipe</h2>
          <p className="about-body">
            De la cuisine à la salle, notre équipe partage une même passion : l'hospitalité sans
            compromis. Chaque service est orchestré avec attention, chaque détail compte — du pli de la
            serviette à la température du vin.
          </p>
        </div>
      </section>

      {/* ─── Le Garden ─── */}
      <section className="about-garden" ref={gardenRef}>
        <div className="garden-bg">
          <img
            src="https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?w=1600&q=80"
            alt="Tropical garden restaurant"
            className="img-treatment garden-parallax"
          />
          <div className="garden-overlay" />
        </div>
        <div className="garden-content reveal">
          <h2 className="garden-title">Le Garden</h2>
          <p className="garden-subtitle">
            Un jardin tropical luxuriant, baigné de jazz live et de lumières tamisées.
            L'endroit à Lomé pour les soirées qui comptent.
          </p>
        </div>
      </section>
    </div>
  );
}
