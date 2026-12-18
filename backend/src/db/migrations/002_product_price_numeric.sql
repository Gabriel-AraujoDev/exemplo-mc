DO $$
DECLARE
  price_type TEXT;
BEGIN
  SELECT data_type INTO price_type
  FROM information_schema.columns
  WHERE table_schema = current_schema()
    AND table_name = 'products'
    AND column_name = 'price';

  IF price_type IS NULL THEN
    RAISE EXCEPTION 'products.price column does not exist';
  END IF;

  IF price_type <> 'numeric' THEN
    IF EXISTS (
      SELECT 1
      FROM products
      WHERE CASE
        WHEN regexp_replace(btrim(price::text), '^R\$[[:space:]]*', '') ~ '^[0-9]{1,3}(\.[0-9]{3})*,[0-9]{2}$'
          THEN replace(replace(regexp_replace(btrim(price::text), '^R\$[[:space:]]*', ''), '.', ''), ',', '.')::numeric(12,2)
        WHEN regexp_replace(btrim(price::text), '^R\$[[:space:]]*', '') ~ '^[0-9]+,[0-9]{1,2}$'
          THEN replace(regexp_replace(btrim(price::text), '^R\$[[:space:]]*', ''), ',', '.')::numeric(12,2)
        WHEN regexp_replace(btrim(price::text), '^R\$[[:space:]]*', '') ~ '^[0-9]+(\.[0-9]{1,2})?$'
          THEN regexp_replace(btrim(price::text), '^R\$[[:space:]]*', '')::numeric(12,2)
        ELSE NULL
      END IS NULL
    ) THEN
      RAISE EXCEPTION 'Some products contain invalid prices; migration stopped without changing data';
    END IF;

    ALTER TABLE products
      ALTER COLUMN price TYPE NUMERIC(12,2)
      USING (
        CASE
          WHEN regexp_replace(btrim(price::text), '^R\$[[:space:]]*', '') ~ '^[0-9]{1,3}(\.[0-9]{3})*,[0-9]{2}$'
            THEN replace(replace(regexp_replace(btrim(price::text), '^R\$[[:space:]]*', ''), '.', ''), ',', '.')::numeric(12,2)
          WHEN regexp_replace(btrim(price::text), '^R\$[[:space:]]*', '') ~ '^[0-9]+,[0-9]{1,2}$'
            THEN replace(regexp_replace(btrim(price::text), '^R\$[[:space:]]*', ''), ',', '.')::numeric(12,2)
          WHEN regexp_replace(btrim(price::text), '^R\$[[:space:]]*', '') ~ '^[0-9]+(\.[0-9]{1,2})?$'
            THEN regexp_replace(btrim(price::text), '^R\$[[:space:]]*', '')::numeric(12,2)
        END
      );
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conname = 'products_price_nonnegative'
      AND conrelid = 'products'::regclass
  ) THEN
    ALTER TABLE products
      ADD CONSTRAINT products_price_nonnegative CHECK (price >= 0);
  END IF;
END $$;
