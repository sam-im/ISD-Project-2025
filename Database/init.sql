CREATE TABLE IF NOT EXISTS category (
       id         serial        PRIMARY KEY,
       name       varchar(50)   NOT NULL
);

CREATE TABLE IF NOT EXISTS expense (
       id         uuid          PRIMARY KEY DEFAULT gen_random_uuid (),
       date       date          NOT NULL DEFAULT now (),
       amount     numeric       NOT NULL,
       cat_id     integer       REFERENCES category ON UPDATE CASCADE
);
