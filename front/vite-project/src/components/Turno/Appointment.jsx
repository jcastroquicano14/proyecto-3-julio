
import Styles from './Turno.module.css';

const Appointmnent = ({ id,date,time,status }) => {
  return (
    <div className={Styles.card}>
      <div className={Styles.cardHeader}>
        <span className={Styles.turnoId}>Turno #{id}</span>
        {/* Clase dinámica según el estado */}
        <span className={`${Styles.badge} ${status === 'active' ? Styles.active : Styles.cancelled}`}>
          {status}
        </span>
      </div>
      
      <div className={Styles.cardBody}>
        <div className={Styles.infoRow}>
          <label>FECHA:</label>
          <div className={Styles.valueBox}>{date}</div>
        </div>
        <div className={Styles.infoRow}>
          <label>HORA:</label>
          <div className={Styles.valueBox}>{time}</div>
        </div>
      </div>
    </div>
  );
};

export default Appointmnent;