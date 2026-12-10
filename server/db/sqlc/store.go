package db

import (
	"database/sql"
)

type Store struct {
	*Queries
	db *sql.DB
}

// new store
func NewStore(db *sql.DB) *Store {
	return &Store{
		db:      db,
		Queries: New(db),
	}
}

// execTx: execute a function within a db transaction
// func (store *Store) execTx(ctx context.Context, fn func(*Queries) error) error {
// 	// tx, db := store.db.BeginTx(ctx, &sql.TxOptions{})
// 	tx, err := store.db.BeginTx(ctx, nil)

// 	if err != nil {
// 		return err
// 	}

// 	q := New(tx)
// 	err = fn(q)

// 	if err != nil {
// 		if rbErr := tx.Rollback(); rbErr != nil {
// 			return fmt.Errorf("tx err: %v, rb err: %v", err, rbErr)
// 		}
// 		return err
// 	}

// 	return tx.Commit()
// }
