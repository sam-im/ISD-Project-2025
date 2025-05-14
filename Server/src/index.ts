import express from 'express';

import { server_conf } from './environments/env';
import routers from './routes';

const app = express();
const port = server_conf.port;

app.use(routers);

app.listen(port, () => {
    console.log(`Listening on port ${port}`);
});
