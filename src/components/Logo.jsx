import { Link } from 'react-router-dom';

export default function Logo({ compact = false }) {
  return (
    <Link className="brand" to="/" aria-label="Virtual IoT and Robotics Learning Lab home">
      <span className="brand-mark" aria-hidden="true">
        <span className="brand-antenna" />
        <span className="brand-eye brand-eye-left" />
        <span className="brand-eye brand-eye-right" />
        <span className="brand-mouth" />
      </span>
      {!compact && (
        <span className="brand-copy">
          <strong>Robo<span>Lab</span></strong>
          <small>Virtual IoT Learning</small>
        </span>
      )}
    </Link>
  );
}
