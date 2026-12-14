import clsx from 'clsx';
import { useId } from 'react';
import Col from 'react-bootstrap/Col';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';

import BreadcrumbText from '@/ui/BreadcrumbText/BreadcrumbText';

import type { PageBreadcrumbProps } from './PageBreadcrumb.props';
import type { FC } from 'react';

import styles from './PageBreadcrumb.module.css';

const PageBreadcrumb: FC<PageBreadcrumbProps> = ({
  title,
  breadcrumbs,
  backgroundImage,
  className,
}) => {
  const titleId = useId();

  return (
    <section
      aria-labelledby={titleId}
      className={clsx(styles.hero, className)}
      style={{ backgroundImage: `url("${backgroundImage}")` }}
    >
      <div className={styles.overlay}>
        <Container>
          <Row>
            <Col xs={12}>
              <BreadcrumbText
                breadcrumbs={breadcrumbs}
                className={styles.content}
                headingId={titleId}
                title={title}
              />
            </Col>
          </Row>
        </Container>
      </div>
    </section>
  );
};

export default PageBreadcrumb;
