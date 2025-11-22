// database/migrations/create_cards_table.js
export async function up(knex) {
  await knex.schema.createTable('cards', (table) => {
    table.increments('id').primary();
    table.string('name').notNullable();
    table.string('description');
    table.string('rarity');
    table.string('image_url');
    table.timestamp('created_at').defaultTo(knex.fn.now());
  });
}

export async function down(knex) {
  await knex.schema.dropTableIfExists('cards');
}

