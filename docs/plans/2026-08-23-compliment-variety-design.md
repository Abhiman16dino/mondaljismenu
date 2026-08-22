# Compliment Variety Design

## Goal

Make the Kind Words dialog feel varied across visits without changing its
once-per-session behavior.

## Behavior

- Expand the local compliment pool to 20 messages.
- Store the last displayed message in local storage.
- On the next session, randomly select from all other messages so the same
  compliment cannot appear twice in a row.
- If browser storage is unavailable, continue with a normal random selection.
