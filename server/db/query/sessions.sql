-- name: CreateSession :one
INSERT INTO sessions (id, user_id, refresh_token, user_agent, ip_address,is_blocked, expired_at)
VALUES ($1, $2, $3, $4, $5, $6, $7)
RETURNING *;

-- name: GetSessionByUserId :one
SELECT * FROM sessions
WHERE user_id = $1
AND is_blocked = false
ORDER BY created_at DESC
LIMIT 1;

-- name: GetSessionByToken :one
SELECT * FROM sessions
WHERE refresh_token = $1
AND is_blocked = false
LIMIT 1;

-- name: UpdateSession :one
UPDATE sessions
SET refresh_token = $2, user_agent = $3, ip_address = $4, expired_at = $5, last_used_at = now()
WHERE id = $1
RETURNING *;

-- name: BlockSession :exec
UPDATE sessions
SET is_blocked = true
WHERE id = $1;

-- name: DeleteExpiredSessions :exec
DELETE FROM sessions
WHERE expired_at < now();
