-- CREATE TYPE IF NOT EXISTS currency AS ENUM ('chf');
-- -- Apparently 'IF NOT EXISTS' can't be used with user created TYPEs,
-- -- this is the workaround:
DROP TYPE IF EXISTS currency;
CREATE TYPE currency AS ENUM ('chf');

CREATE TABLE IF NOT EXISTS expense (
       id            UUID          PRIMARY KEY DEFAULT gen_random_uuid (),
       amount        NUMERIC       NOT NULL,
       currency      currency      NOT NULL DEFAULT 'chf',
       date          DATE          NOT NULL,
);
