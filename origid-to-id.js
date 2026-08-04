#!/usr/bin/env node
import { basename } from 'node:path';

main(process.argv.slice(2));

function main(args) {
  if(args.length !== 2)
    return usage();
  console.log(`preliminary test - add more fields from ${args[0]} or ${args[1]} to verify: 

SELECT ${args[0]}.id,
       ${args[0]}.${args[1]}_id AS old_${args[1]}_id,
       ${args[1]}.id AS new_${args[1]}_id
FROM ${args[0]}
JOIN ${args[1]} ON ${args[0]}.${args[1]}_id = ${args[1]}.origid;


query that changes ${args[0]}_id values:

UPDATE ${args[0]}
SET ${args[1]}_id = ${args[1]}.id
FROM ${args[1]}
WHERE ${args[0]}.${args[1]}_id = ${args[1]}.origid;


When ALL references to old origid fields have been converted:

ALTER TABLE ${args[1]} DROP COLUMN origid;
`);

}

function usage() {
  console.log(`usage:
${basename(process.argv[1])} table-WithForeign-key related-table

The table with foreign key is the table with a field named \`othertable\`_id

This script only outputs sql text - for copy/paste use to psql
`);
}
