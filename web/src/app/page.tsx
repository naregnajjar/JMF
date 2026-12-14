import Col from 'react-bootstrap/esm/Col';
import Container from 'react-bootstrap/esm/Container';
import Row from 'react-bootstrap/esm/Row';

import type { FC } from 'react';

const Page: FC = () => {
  return (
    <main>
      <Container>
        <Row>
          <Col lg={8} className='mx-auto'>
            <h1>Hello, World!</h1>
          </Col>
        </Row>
      </Container>
    </main>
  );
};

export default Page;
