import styles from './GoogleMap.module.css';

export const GoogleMap = () => {
  return (
    <div className={`overflow-hidden rounded-5 border ${styles.map}`}>
      <iframe
        allowFullScreen
        className='d-block w-100 h-100 border-0'
        loading='lazy'
        referrerPolicy='strict-origin-when-cross-origin'
        src='https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2000!2d44.52105638038565!3d40.185374338322646!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x406abdfd6ff2acf9%3A0x757f910d13ed2b6d!2sJinishian%20Memorial%20Foundation!5e0!3m2!1sen!2sus!4v1797330977724!5m2!1sen!2sus'
        title='Jinishian Memorial Foundation on Google Maps'
      />
    </div>
  );
};
