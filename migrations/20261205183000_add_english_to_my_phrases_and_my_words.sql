alter table my_phrases
add column if not exists english text not null default '';

alter table my_words
add column if not exists english text not null default '';
