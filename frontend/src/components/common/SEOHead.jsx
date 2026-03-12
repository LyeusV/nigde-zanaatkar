import { Helmet } from 'react-helmet-async';
import { useTheme } from '../../context/ThemeContext';

function SEOHead({ title, description, image }) {
  const { siteName } = useTheme();
  const fullTitle = title ? `${title} | ${siteName}` : siteName;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      {description && <meta name="description" content={description} />}
      <meta property="og:title" content={fullTitle} />
      {description && <meta property="og:description" content={description} />}
      {image && <meta property="og:image" content={image} />}
      <meta property="og:type" content="website" />
    </Helmet>
  );
}

export default SEOHead;
