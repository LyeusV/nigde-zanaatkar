-- craftsman_contents tablosundaki craftsman_id sütununu UNIQUE yapıyoruz.
-- Bu sayede bir zanaatkarın sadece tek bir içerik kaydı olabilir (1:1 ilişki).

DO $$ 
BEGIN 
    IF NOT EXISTS (
        SELECT 1 
        FROM pg_constraint 
        WHERE conname = 'unique_craftsman_content'
    ) THEN 
        ALTER TABLE craftsman_contents ADD CONSTRAINT unique_craftsman_content UNIQUE (craftsman_id);
    END IF; 
END $$;
