CREATE TABLE IF NOT EXISTS expense (
       id         uuid          PRIMARY KEY DEFAULT gen_random_uuid (),
       date       date          NOT NULL DEFAULT now (),
       amount     numeric       NOT NULL
);
