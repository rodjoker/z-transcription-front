import Link from 'next/link';

// Componente para la barra superior
const TopBar = () => {
  return (
    <nav style={{ display: 'flex', justifyContent: 'center', backgroundColor: '#333', padding: '10px' }}>
      <ul style={{ listStyle: 'none', display: 'flex', margin: 0, padding: 0 }}>
        <li style={{ marginRight: '20px' }}>
          <Link href="/" style={{ color: 'white', textDecoration: 'none' }}>
            Home
          </Link>
        </li>
        <li style={{ marginRight: '20px' }}>
          <Link href="/app_1" style={{ color: 'white', textDecoration: 'none' }}>
            app_1
          </Link>
        </li>
        <li style={{ marginRight: '20px' }}>
          <Link href="/app_2" style={{ color: 'white', textDecoration: 'none' }}>
            app_2
          </Link>
        </li>
        <li>
          <Link href="/app_3" style={{ color: 'white', textDecoration: 'none' }}>
            app_3
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default TopBar;