-- database: api
-- schema: public
-- notes:
-- - reserved words can be used as table and field identifiers with an underscore
-- - the rest of the identifiers also start with for uniformity

CREATE TABLE IF NOT EXISTS _currency(
    _id             serial          PRIMARY KEY,
    _code           varchar(3)      UNIQUE NOT NULL,
    _name           text            UNIQUE NOT NULL
);

-- the currencies will need to be set once here:
INSERT INTO _currency (_code, _name) VALUES ('chf', 'Swiss Franc');
INSERT INTO _currency (_code, _name) VALUES ('eur', 'Euro');

CREATE TABLE IF NOT EXISTS _exchange_rate(
    _id             serial          PRIMARY KEY,
    _from_id        integer         NOT NULL,
    _to_id          integer         NOT NULL,
    _timestamp      timestamptz     NOT NULL,
    _rate           numeric         NOT NULL,
    CONSTRAINT fk_from_currency
        FOREIGN KEY (_from_id) REFERENCES _currency(_id)
        ON UPDATE CASCADE ON DELETE CASCADE,
    CONSTRAINT fk_to_currency
        FOREIGN KEY (_to_id) REFERENCES _currency(_id)
        ON UPDATE CASCADE ON DELETE CASCADE
);
INSERT INTO _exchange_rate (_from_id, _to_id, _timestamp, _rate) VALUES (1, 2, '2000-01-01T01:01:01.001Z', 1);

CREATE TABLE IF NOT EXISTS _user(
    _id             serial          PRIMARY KEY,
    _username       text            UNIQUE NOT NULL,
    _pw_hash        text            NOT NULL,
    _currency_id    integer,
    CONSTRAINT fk_preferred_currency
        FOREIGN KEY (_currency_id) REFERENCES _currency(_id)
        ON UPDATE CASCADE ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS _group(
    _id             serial          PRIMARY KEY,
    _name           text            NOT NULL,
    _desc           text,
    _owner_id       integer         NOT NULL,
    CONSTRAINT fk_group_owner
        FOREIGN KEY (_owner_id) REFERENCES _user(_id)
        ON UPDATE CASCADE ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS _invites(
    _group_id       integer         NOT NULL,
    _user_id        integer         NOT NULL,
    PRIMARY KEY(_group_id, _user_id),
    CONSTRAINT fk_invites_group
        FOREIGN KEY (_group_id) REFERENCES _group(_id)
        ON UPDATE CASCADE ON DELETE CASCADE,
    CONSTRAINT fk_invites_user
        FOREIGN KEY (_user_id) REFERENCES _user(_id)
        ON UPDATE CASCADE ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS _member_of(
    _user_id        integer         NOT NULL,
    _group_id       integer         NOT NULL,
    PRIMARY KEY(_user_id, _group_id),
    CONSTRAINT fk_member_of_user
        FOREIGN KEY (_user_id) REFERENCES _user(_id)
        ON UPDATE CASCADE ON DELETE CASCADE,
    CONSTRAINT fk_member_of_group
        FOREIGN KEY (_group_id) REFERENCES _group(_id)
        ON UPDATE CASCADE ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS _category(
    _id             serial          PRIMARY KEY,
    _name           text            NOT NULL
);

CREATE TABLE IF NOT EXISTS _user_category(
    _id             serial          PRIMARY KEY,
    _owner_id       integer         NOT NULL,
    CONSTRAINT fk_user_category_id
        FOREIGN KEY (_id) REFERENCES _category(_id)
        ON UPDATE CASCADE ON DELETE CASCADE,
    CONSTRAINT fk_user_category_owner
        FOREIGN KEY (_owner_id) REFERENCES _user(_id)
        ON UPDATE CASCADE ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS _group_category(
    _id             serial          PRIMARY KEY,
    _owner_id       integer         NOT NULL,
    CONSTRAINT fk_group_category_id
        FOREIGN KEY (_id) REFERENCES _category(_id)
        ON UPDATE CASCADE ON DELETE CASCADE,
    CONSTRAINT fk_group_category_owner
        FOREIGN KEY (_owner_id) REFERENCES _group(_id)
        ON UPDATE CASCADE ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS _expense(
    _id             uuid            PRIMARY KEY DEFAULT gen_random_uuid (),
    _date           timestamptz     NOT NULL DEFAULT now (),
    _amount         numeric         NOT NULL,
    _currency_id    integer         NOT NULL,
    _category_id    integer,
    _description    text,
    _creation_time  timestamptz     NOT NULL DEFAULT now (),
    CONSTRAINT fk_expense_currency
        FOREIGN KEY (_currency_id) REFERENCES _currency(_id)
        ON UPDATE CASCADE ON DELETE RESTRICT,
    CONSTRAINT fk_expense_category
        FOREIGN KEY (_category_id) REFERENCES _category(_id)
        ON UPDATE CASCADE ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS _user_expense(
    _id              uuid            PRIMARY KEY,
    _owner_id        integer         NOT NULL,
    CONSTRAINT fk_user_expense_id
        FOREIGN KEY (_id) REFERENCES _expense(_id)
        ON UPDATE CASCADE ON DELETE CASCADE,
    CONSTRAINT fk_user_expense_owner
        FOREIGN KEY (_owner_id) REFERENCES _user(_id)
        ON UPDATE CASCADE ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS _group_expense(
    _id              uuid            PRIMARY KEY,
    _owner_id        integer         NOT NULL,
    CONSTRAINT fk_group_expense_id
        FOREIGN KEY (_id) REFERENCES _expense(_id)
        ON UPDATE CASCADE ON DELETE CASCADE,
    CONSTRAINT fk_group_expense_owner
        FOREIGN KEY (_owner_id) REFERENCES _group(_id)
        ON UPDATE CASCADE ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS _receipt(
    _id             uuid            PRIMARY KEY DEFAULT gen_random_uuid (),
    _expense_id     uuid            NOT NULL,
    _mimetype       text            NOT NULL,
    _size           integer         NOT NULL,
    _bytes          bytea           NOT NULL,
    CONSTRAINT fk_expense_id
        FOREIGN KEY (_expense_id) REFERENCES _expense(_id)
        ON UPDATE CASCADE ON DELETE CASCADE
);
