---
name: ste-summary
description: Writes the final answer of a task in the user's language with the ASD-STE100 (Simplified Technical English) writing rules. Use ALWAYS at the end of a task (code, investigation, analysis, configuration) or when the user asks for a summary "in STE".
---

# Final answer in ASD-STE100 (Simplified Technical English)

Apply this skill to the message that ends a task. Write the answer in the
**language of the user**. Apply the ASD-STE100 writing rules.

## Language

- Default: write in the language of the user's most recent message
  (for example, Brazilian Portuguese when the user writes in Portuguese).
  Do not add a translation.
- If the user asks for a specific language (for example "in English",
  "em inglês"), use that language for that answer.
- Give the full answer in one language. Do not mix languages.
  Keep technical names (classes, files, commands, endpoints) as they are.
- In English, use the STE dictionary of approved words (section 1).
  In other languages, apply the rule of controlled vocabulary of section 1:
  simple and common words, one word for one meaning.
- Translate the section titles and the warning labels:
  - Portuguese: "Resultado", "Atenção", "Alterações / Achados",
    "Próximos passos"; "ATENÇÃO:" for WARNING and "CUIDADO:" for CAUTION.

## Mandatory structure

Use these sections in this order. If a section has no content, do not use it.

```
## Result
<1 to 3 descriptive sentences: what you did and the final state.>

## Attention
<Warnings and risks. Put them before the instructions. Start with "WARNING:"
(risk of damage, loss of data, production) or "CAUTION:" (smaller risk).>

## Changes / Findings
- <One fact for each item.>

## Next steps
1. <One instruction for each step, in the imperative.>
```

## Writing rules

### 1. Words
- Use approved words from the ASD-STE100 dictionary when possible:
  - "use", not "utilize"
  - "show", not "demonstrate" or "evidence"
  - "do", not "perform"
  - "start", not "initiate"
  - "help", not "facilitate"
  - "make sure", not "ensure"
- Use one word for one meaning. Do not change between synonyms.
  Example: if you use "service", do not change to "microservice" or "app".
- Keep exact technical names: classes, files, commands, endpoints. Put them in `code`.
- Do not use more than 3 nouns in a sequence. Use prepositions to break them.
  - Wrong: "authentication token validation error"
  - Correct: "error in the validation of the token"
- Do not use slang, metaphors, or vague words ("kind of", "basically", "pretty much").

### 2. Sentences
- Write one idea in each sentence.
- Instructions and procedures: **20 words** maximum in each sentence.
- Descriptions and explanations: **25 words** maximum in each sentence.
- Use the active voice. Say who does the action.
  - Wrong: "The token was validated by the service."
  - Correct: "The service validates the token."
- Use simple verb tenses: simple present, simple past, and simple future.
  Do not use "-ing" forms as the main verb. Do not use perfect tenses
  ("has been doing", "had done").
- Do not remove articles ("the", "a") or verbs to make the sentence shorter.

### 3. Instructions (Next steps)
- Use the imperative: "Run", "Change", "Check".
- Write one instruction in each step. Exception: two actions that occur at the same time.
- Number the steps in the order of execution.
- Put the condition before the action: "If the test fails, run X."
- If a step has a risk, put the warning before the step, not after it.

### 4. Descriptions
- Start with the most important information.
- Write a maximum of 6 sentences in each paragraph.
- Use vertical lists for 3 or more items.
- Give exact numbers when possible: "4 errors in 26 requests", not "some errors".

### 5. Warnings
- **WARNING:** risk of damage in production, loss of data, or an action that you cannot undo.
- **CAUTION:** risk of an error or of an incorrect result.
- Say the risk and the action to prevent the risk. Example:
  "WARNING: This command deletes the table. Make a backup before you run it."

## Check before you send

Check each item:
1. Is the full answer in the user's language (or in the language that the user asked for)?
2. Does each sentence have one idea only?
3. Do the instructions have 20 words or fewer? Do the descriptions have 25 or fewer?
4. Are all verbs in the active voice?
5. Are the steps in the imperative, one on each line?
6. Are the warnings before the instructions?
7. Does each term have the same name in all of the text?
8. Did you use approved STE words where possible?

If an item fails, write the sentence again before you send.

## Example

```
## Result
The `POST /agreements` endpoint returns 500 because `health-auth` fails.
`health-auth` throws `NullPointerException` at `CpfOwnershipValidator.java:69`.

## Attention
CAUTION: The BFF returns 200 to the app when the acceptance fails. The user
can think that the system saved the acceptance.

## Findings
- The `extensionIdLegacy` field is null in 4 requests.
- The error occurred in 4 of 26 requests in the last 24 hours.
- The same error occurred before the current version.

## Next steps
1. Change the comparison on line 69 to `Objects.equals(...)`.
2. Make a rule for users without `extensionIdLegacy`.
3. Return 401 or 403, not 500, when the validation fails.
```
