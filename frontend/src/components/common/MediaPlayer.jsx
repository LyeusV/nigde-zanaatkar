import ReactPlayer from 'react-player';

function MediaPlayer({ url, title }) {
  return (
    <div style={{
      borderRadius: 'var(--radius)',
      overflow: 'hidden',
      position: 'relative',
      paddingTop: '56.25%', /* 16:9 aspect ratio */
      background: '#000',
    }}>
      <ReactPlayer
        url={url}
        controls
        width="100%"
        height="100%"
        style={{ position: 'absolute', top: 0, left: 0 }}
        config={{
          file: {
            attributes: {
              controlsList: 'nodownload',
            },
          },
        }}
      />
      {title && (
        <p style={{
          padding: '0.75rem',
          fontSize: '0.9rem',
          fontWeight: 500,
          background: '#f8fafc',
        }}>
          {title}
        </p>
      )}
    </div>
  );
}

export default MediaPlayer;
