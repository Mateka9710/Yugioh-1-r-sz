import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import ContentRow from '../components/ContentRow';
import Top10Row from '../components/Top10Row';
import Footer from '../components/Footer';
import VideoModal from '../components/VideoModal';
import DetailModal from '../components/DetailModal';
import { fetchFromTMDB, TMDB_ENDPOINTS } from '../data/mockData';

const HomePage = () => {
  const [videoModal, setVideoModal] = useState({ isOpen: false, videoKey: '', title: '' });
  const [detailModal, setDetailModal] = useState({ isOpen: false, item: null });
  const [contentRows, setContentRows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAllContent = async () => {
      const rows = await Promise.all([
        fetchFromTMDB(TMDB_ENDPOINTS.trending).then((data) => ({
          title: 'Felkapott',
          items: data?.results || [],
        })),
        fetchFromTMDB(TMDB_ENDPOINTS.netflixOriginals).then((data) => ({
          title: 'Netflix Eredeti tartalmak',
          items: data?.results || [],
          isLarge: true,
        })),
        fetchFromTMDB(TMDB_ENDPOINTS.topRated).then((data) => ({
          title: 'Legjobban értékeltek',
          items: data?.results || [],
        })),
        fetchFromTMDB(TMDB_ENDPOINTS.actionMovies).then((data) => ({
          title: 'Akciófilmek',
          items: data?.results || [],
        })),
        fetchFromTMDB(TMDB_ENDPOINTS.comedyMovies).then((data) => ({
          title: 'Vígjátékok',
          items: data?.results || [],
        })),
        fetchFromTMDB(TMDB_ENDPOINTS.horrorMovies).then((data) => ({
          title: 'Horrorfilmek',
          items: data?.results || [],
        })),
        fetchFromTMDB(TMDB_ENDPOINTS.romanceMovies).then((data) => ({
          title: 'Romantikus filmek',
          items: data?.results || [],
        })),
        fetchFromTMDB(TMDB_ENDPOINTS.documentaries).then((data) => ({
          title: 'Dokumentumfilmek',
          items: data?.results || [],
        })),
      ]);

      setContentRows(rows);
      setLoading(false);
    };

    fetchAllContent();
  }, []);

  const handlePlayClick = (videoKey, title) => {
    setVideoModal({ isOpen: true, videoKey, title });
    setDetailModal({ isOpen: false, item: null });
  };

  const handleMoreInfoClick = (item) => {
    setDetailModal({ isOpen: true, item });
  };

  const closeVideoModal = () => {
    setVideoModal({ isOpen: false, videoKey: '', title: '' });
  };

  const closeDetailModal = () => {
    setDetailModal({ isOpen: false, item: null });
  };

  return (
    <div className="min-h-screen bg-[#141414]">
      <Navbar />
      
      <main>
        <HeroSection
          onPlayClick={handlePlayClick}
          onMoreInfoClick={handleMoreInfoClick}
        />

        <div className="relative -mt-32 z-10">
          {loading ? (
            // Loading skeletons
            <div className="space-y-8 px-4 md:px-12">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="space-y-2">
                  <div className="h-6 w-48 bg-gray-800 rounded animate-pulse" />
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5, 6].map((j) => (
                      <div
                        key={j}
                        className="w-48 h-28 bg-gray-800 rounded animate-pulse flex-shrink-0"
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <>
              {/* First Row */}
              {contentRows[0] && (
                <ContentRow
                  title={contentRows[0].title}
                  items={contentRows[0].items}
                  onPlayClick={handlePlayClick}
                  onMoreInfoClick={handleMoreInfoClick}
                />
              )}

              {/* Netflix Originals (Large Row) */}
              {contentRows[1] && (
                <ContentRow
                  title={contentRows[1].title}
                  items={contentRows[1].items}
                  onPlayClick={handlePlayClick}
                  onMoreInfoClick={handleMoreInfoClick}
                  isLargeRow={true}
                />
              )}

              {/* Top 10 */}
              <Top10Row
                onPlayClick={handlePlayClick}
                onMoreInfoClick={handleMoreInfoClick}
              />

              {/* Remaining Rows */}
              {contentRows.slice(2).map((row, index) => (
                <ContentRow
                  key={index}
                  title={row.title}
                  items={row.items}
                  onPlayClick={handlePlayClick}
                  onMoreInfoClick={handleMoreInfoClick}
                />
              ))}
            </>
          )}
        </div>
      </main>

      <Footer />

      {/* Video Modal */}
      {videoModal.isOpen && (
        <VideoModal
          videoKey={videoModal.videoKey}
          title={videoModal.title}
          onClose={closeVideoModal}
        />
      )}

      {/* Detail Modal */}
      {detailModal.isOpen && detailModal.item && (
        <DetailModal
          item={detailModal.item}
          onClose={closeDetailModal}
          onPlayClick={handlePlayClick}
        />
      )}
    </div>
  );
};

export default HomePage;
