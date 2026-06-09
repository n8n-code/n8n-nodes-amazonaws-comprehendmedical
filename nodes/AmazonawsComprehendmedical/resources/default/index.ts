import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Describe Entities Detection V 2 Job",
					"value": "Describe Entities Detection V 2 Job",
					"action": "Describe Entities Detection V 2 Job",
					"description": "Gets the properties associated with a medical entities detection job. Use this operation to get the status of a detection job.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=ComprehendMedical_20181030.DescribeEntitiesDetectionV2Job"
						}
					}
				},
				{
					"name": "Describe ICD 10 CM Inference Job",
					"value": "Describe ICD 10 CM Inference Job",
					"action": "Describe ICD 10 CM Inference Job",
					"description": "Gets the properties associated with an InferICD10CM job. Use this operation to get the status of an inference job.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=ComprehendMedical_20181030.DescribeICD10CMInferenceJob"
						}
					}
				},
				{
					"name": "Describe PHI Detection Job",
					"value": "Describe PHI Detection Job",
					"action": "Describe PHI Detection Job",
					"description": "Gets the properties associated with a protected health information (PHI) detection job. Use this operation to get the status of a detection job.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=ComprehendMedical_20181030.DescribePHIDetectionJob"
						}
					}
				},
				{
					"name": "Describe Rx Norm Inference Job",
					"value": "Describe Rx Norm Inference Job",
					"action": "Describe Rx Norm Inference Job",
					"description": "Gets the properties associated with an InferRxNorm job. Use this operation to get the status of an inference job.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=ComprehendMedical_20181030.DescribeRxNormInferenceJob"
						}
					}
				},
				{
					"name": "Describe SNOMEDCT Inference Job",
					"value": "Describe SNOMEDCT Inference Job",
					"action": "Describe SNOMEDCT Inference Job",
					"description": " Gets the properties associated with an InferSNOMEDCT job. Use this operation to get the status of an inference job. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=ComprehendMedical_20181030.DescribeSNOMEDCTInferenceJob"
						}
					}
				},
				{
					"name": "Detect Entities V 2",
					"value": "Detect Entities V 2",
					"action": "Detect Entities V 2",
					"description": "<p>Inspects the clinical text for a variety of medical entities and returns specific information about them such as entity category, location, and confidence score on that information. Amazon Comprehend Medical only detects medical entities in English language texts.</p> <p>The <code>DetectEntitiesV2</code> operation replaces the <a>DetectEntities</a> operation. This new action uses a different model for determining the entities in your medical text and changes the way that some entities are returned in the output. You should use the <code>DetectEntitiesV2</code> operation in all new applications.</p> <p>The <code>DetectEntitiesV2</code> operation returns the <code>Acuity</code> and <code>Direction</code> entities as attributes instead of types. </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=ComprehendMedical_20181030.DetectEntitiesV2"
						}
					}
				},
				{
					"name": "Detect PHI",
					"value": "Detect PHI",
					"action": "Detect PHI",
					"description": " Inspects the clinical text for protected health information (PHI) entities and returns the entity category, location, and confidence score for each entity. Amazon Comprehend Medical only detects entities in English language texts.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=ComprehendMedical_20181030.DetectPHI"
						}
					}
				},
				{
					"name": "Infer ICD 10 CM",
					"value": "Infer ICD 10 CM",
					"action": "Infer ICD 10 CM",
					"description": "InferICD10CM detects medical conditions as entities listed in a patient record and links those entities to normalized concept identifiers in the ICD-10-CM knowledge base from the Centers for Disease Control. Amazon Comprehend Medical only detects medical entities in English language texts. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=ComprehendMedical_20181030.InferICD10CM"
						}
					}
				},
				{
					"name": "Infer Rx Norm",
					"value": "Infer Rx Norm",
					"action": "Infer Rx Norm",
					"description": "InferRxNorm detects medications as entities listed in a patient record and links to the normalized concept identifiers in the RxNorm database from the National Library of Medicine. Amazon Comprehend Medical only detects medical entities in English language texts. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=ComprehendMedical_20181030.InferRxNorm"
						}
					}
				},
				{
					"name": "Infer SNOMEDCT",
					"value": "Infer SNOMEDCT",
					"action": "Infer SNOMEDCT",
					"description": " InferSNOMEDCT detects possible medical concepts as entities and links them to codes from the Systematized Nomenclature of Medicine, Clinical Terms (SNOMED-CT) ontology",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=ComprehendMedical_20181030.InferSNOMEDCT"
						}
					}
				},
				{
					"name": "List Entities Detection V 2 Jobs",
					"value": "List Entities Detection V 2 Jobs",
					"action": "List Entities Detection V 2 Jobs",
					"description": "Gets a list of medical entity detection jobs that you have submitted.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=ComprehendMedical_20181030.ListEntitiesDetectionV2Jobs"
						}
					}
				},
				{
					"name": "List ICD 10 CM Inference Jobs",
					"value": "List ICD 10 CM Inference Jobs",
					"action": "List ICD 10 CM Inference Jobs",
					"description": "Gets a list of InferICD10CM jobs that you have submitted.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=ComprehendMedical_20181030.ListICD10CMInferenceJobs"
						}
					}
				},
				{
					"name": "List PHI Detection Jobs",
					"value": "List PHI Detection Jobs",
					"action": "List PHI Detection Jobs",
					"description": "Gets a list of protected health information (PHI) detection jobs that you have submitted.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=ComprehendMedical_20181030.ListPHIDetectionJobs"
						}
					}
				},
				{
					"name": "List Rx Norm Inference Jobs",
					"value": "List Rx Norm Inference Jobs",
					"action": "List Rx Norm Inference Jobs",
					"description": "Gets a list of InferRxNorm jobs that you have submitted.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=ComprehendMedical_20181030.ListRxNormInferenceJobs"
						}
					}
				},
				{
					"name": "List SNOMEDCT Inference Jobs",
					"value": "List SNOMEDCT Inference Jobs",
					"action": "List SNOMEDCT Inference Jobs",
					"description": " Gets a list of InferSNOMEDCT jobs a user has submitted. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=ComprehendMedical_20181030.ListSNOMEDCTInferenceJobs"
						}
					}
				},
				{
					"name": "Start Entities Detection V 2 Job",
					"value": "Start Entities Detection V 2 Job",
					"action": "Start Entities Detection V 2 Job",
					"description": "Starts an asynchronous medical entity detection job for a collection of documents. Use the <code>DescribeEntitiesDetectionV2Job</code> operation to track the status of a job.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=ComprehendMedical_20181030.StartEntitiesDetectionV2Job"
						}
					}
				},
				{
					"name": "Start ICD 10 CM Inference Job",
					"value": "Start ICD 10 CM Inference Job",
					"action": "Start ICD 10 CM Inference Job",
					"description": "Starts an asynchronous job to detect medical conditions and link them to the ICD-10-CM ontology. Use the <code>DescribeICD10CMInferenceJob</code> operation to track the status of a job.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=ComprehendMedical_20181030.StartICD10CMInferenceJob"
						}
					}
				},
				{
					"name": "Start PHI Detection Job",
					"value": "Start PHI Detection Job",
					"action": "Start PHI Detection Job",
					"description": "Starts an asynchronous job to detect protected health information (PHI). Use the <code>DescribePHIDetectionJob</code> operation to track the status of a job.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=ComprehendMedical_20181030.StartPHIDetectionJob"
						}
					}
				},
				{
					"name": "Start Rx Norm Inference Job",
					"value": "Start Rx Norm Inference Job",
					"action": "Start Rx Norm Inference Job",
					"description": "Starts an asynchronous job to detect medication entities and link them to the RxNorm ontology. Use the <code>DescribeRxNormInferenceJob</code> operation to track the status of a job.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=ComprehendMedical_20181030.StartRxNormInferenceJob"
						}
					}
				},
				{
					"name": "Start SNOMEDCT Inference Job",
					"value": "Start SNOMEDCT Inference Job",
					"action": "Start SNOMEDCT Inference Job",
					"description": " Starts an asynchronous job to detect medical concepts and link them to the SNOMED-CT ontology. Use the DescribeSNOMEDCTInferenceJob operation to track the status of a job. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=ComprehendMedical_20181030.StartSNOMEDCTInferenceJob"
						}
					}
				},
				{
					"name": "Stop Entities Detection V 2 Job",
					"value": "Stop Entities Detection V 2 Job",
					"action": "Stop Entities Detection V 2 Job",
					"description": "Stops a medical entities detection job in progress.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=ComprehendMedical_20181030.StopEntitiesDetectionV2Job"
						}
					}
				},
				{
					"name": "Stop ICD 10 CM Inference Job",
					"value": "Stop ICD 10 CM Inference Job",
					"action": "Stop ICD 10 CM Inference Job",
					"description": "Stops an InferICD10CM inference job in progress.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=ComprehendMedical_20181030.StopICD10CMInferenceJob"
						}
					}
				},
				{
					"name": "Stop PHI Detection Job",
					"value": "Stop PHI Detection Job",
					"action": "Stop PHI Detection Job",
					"description": "Stops a protected health information (PHI) detection job in progress.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=ComprehendMedical_20181030.StopPHIDetectionJob"
						}
					}
				},
				{
					"name": "Stop Rx Norm Inference Job",
					"value": "Stop Rx Norm Inference Job",
					"action": "Stop Rx Norm Inference Job",
					"description": "Stops an InferRxNorm inference job in progress.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=ComprehendMedical_20181030.StopRxNormInferenceJob"
						}
					}
				},
				{
					"name": "Stop SNOMEDCT Inference Job",
					"value": "Stop SNOMEDCT Inference Job",
					"action": "Stop SNOMEDCT Inference Job",
					"description": " Stops an InferSNOMEDCT inference job in progress. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=ComprehendMedical_20181030.StopSNOMEDCTInferenceJob"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /#X-Amz-Target=ComprehendMedical_20181030.DescribeEntitiesDetectionV2Job",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Entities Detection V 2 Job"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "ComprehendMedical_20181030.DescribeEntitiesDetectionV2Job",
			"type": "options",
			"options": [
				{
					"name": "Comprehend Medical 20181030 Describe Entities Detection V 2 Job",
					"value": "ComprehendMedical_20181030.DescribeEntitiesDetectionV2Job"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Entities Detection V 2 Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Job Id",
			"name": "JobId",
			"type": "string",
			"default": "",
			"description": "The identifier that Comprehend Medical; generated for the job. The <code>StartEntitiesDetectionV2Job</code> operation returns this identifier in its response.",
			"routing": {
				"send": {
					"property": "JobId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Entities Detection V 2 Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Entities Detection V 2 Job"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=ComprehendMedical_20181030.DescribeICD10CMInferenceJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe ICD 10 CM Inference Job"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "ComprehendMedical_20181030.DescribeICD10CMInferenceJob",
			"type": "options",
			"options": [
				{
					"name": "Comprehend Medical 20181030 Describe ICD 10 CM Inference Job",
					"value": "ComprehendMedical_20181030.DescribeICD10CMInferenceJob"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe ICD 10 CM Inference Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Job Id",
			"name": "JobId",
			"type": "string",
			"default": "",
			"description": "The identifier that Amazon Comprehend Medical generated for the job. <code>The StartICD10CMInferenceJob</code> operation returns this identifier in its response.",
			"routing": {
				"send": {
					"property": "JobId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe ICD 10 CM Inference Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe ICD 10 CM Inference Job"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=ComprehendMedical_20181030.DescribePHIDetectionJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe PHI Detection Job"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "ComprehendMedical_20181030.DescribePHIDetectionJob",
			"type": "options",
			"options": [
				{
					"name": "Comprehend Medical 20181030 Describe PHI Detection Job",
					"value": "ComprehendMedical_20181030.DescribePHIDetectionJob"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe PHI Detection Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Job Id",
			"name": "JobId",
			"type": "string",
			"default": "",
			"description": "The identifier that Comprehend Medical; generated for the job. The <code>StartPHIDetectionJob</code> operation returns this identifier in its response.",
			"routing": {
				"send": {
					"property": "JobId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe PHI Detection Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe PHI Detection Job"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=ComprehendMedical_20181030.DescribeRxNormInferenceJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Rx Norm Inference Job"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "ComprehendMedical_20181030.DescribeRxNormInferenceJob",
			"type": "options",
			"options": [
				{
					"name": "Comprehend Medical 20181030 Describe Rx Norm Inference Job",
					"value": "ComprehendMedical_20181030.DescribeRxNormInferenceJob"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Rx Norm Inference Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Job Id",
			"name": "JobId",
			"type": "string",
			"default": "",
			"description": "The identifier that Amazon Comprehend Medical generated for the job. The StartRxNormInferenceJob operation returns this identifier in its response.",
			"routing": {
				"send": {
					"property": "JobId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Rx Norm Inference Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Rx Norm Inference Job"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=ComprehendMedical_20181030.DescribeSNOMEDCTInferenceJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe SNOMEDCT Inference Job"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "ComprehendMedical_20181030.DescribeSNOMEDCTInferenceJob",
			"type": "options",
			"options": [
				{
					"name": "Comprehend Medical 20181030 Describe SNOMEDCT Inference Job",
					"value": "ComprehendMedical_20181030.DescribeSNOMEDCTInferenceJob"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe SNOMEDCT Inference Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Job Id",
			"name": "JobId",
			"type": "string",
			"default": "",
			"description": " The identifier that Amazon Comprehend Medical generated for the job. The StartSNOMEDCTInferenceJob operation returns this identifier in its response. ",
			"routing": {
				"send": {
					"property": "JobId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe SNOMEDCT Inference Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe SNOMEDCT Inference Job"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=ComprehendMedical_20181030.DetectEntitiesV2",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Detect Entities V 2"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "ComprehendMedical_20181030.DetectEntitiesV2",
			"type": "options",
			"options": [
				{
					"name": "Comprehend Medical 20181030 Detect Entities V 2",
					"value": "ComprehendMedical_20181030.DetectEntitiesV2"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Detect Entities V 2"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Text",
			"name": "Text",
			"type": "string",
			"default": "",
			"description": "A UTF-8 string containing the clinical content being examined for entities. Each string must contain fewer than 20,000 bytes of characters.",
			"routing": {
				"send": {
					"property": "Text",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Detect Entities V 2"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Detect Entities V 2"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=ComprehendMedical_20181030.DetectPHI",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Detect PHI"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "ComprehendMedical_20181030.DetectPHI",
			"type": "options",
			"options": [
				{
					"name": "Comprehend Medical 20181030 Detect PHI",
					"value": "ComprehendMedical_20181030.DetectPHI"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Detect PHI"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Text",
			"name": "Text",
			"type": "string",
			"default": "",
			"description": " A UTF-8 text string containing the clinical content being examined for PHI entities. Each string must contain fewer than 20,000 bytes of characters.",
			"routing": {
				"send": {
					"property": "Text",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Detect PHI"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Detect PHI"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=ComprehendMedical_20181030.InferICD10CM",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Infer ICD 10 CM"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "ComprehendMedical_20181030.InferICD10CM",
			"type": "options",
			"options": [
				{
					"name": "Comprehend Medical 20181030 Infer ICD 10 CM",
					"value": "ComprehendMedical_20181030.InferICD10CM"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Infer ICD 10 CM"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Text",
			"name": "Text",
			"type": "string",
			"default": "",
			"description": "The input text used for analysis. The input for InferICD10CM is a string from 1 to 10000 characters.",
			"routing": {
				"send": {
					"property": "Text",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Infer ICD 10 CM"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Infer ICD 10 CM"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=ComprehendMedical_20181030.InferRxNorm",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Infer Rx Norm"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "ComprehendMedical_20181030.InferRxNorm",
			"type": "options",
			"options": [
				{
					"name": "Comprehend Medical 20181030 Infer Rx Norm",
					"value": "ComprehendMedical_20181030.InferRxNorm"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Infer Rx Norm"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Text",
			"name": "Text",
			"type": "string",
			"default": "",
			"description": "The input text used for analysis. The input for InferRxNorm is a string from 1 to 10000 characters.",
			"routing": {
				"send": {
					"property": "Text",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Infer Rx Norm"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Infer Rx Norm"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=ComprehendMedical_20181030.InferSNOMEDCT",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Infer SNOMEDCT"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "ComprehendMedical_20181030.InferSNOMEDCT",
			"type": "options",
			"options": [
				{
					"name": "Comprehend Medical 20181030 Infer SNOMEDCT",
					"value": "ComprehendMedical_20181030.InferSNOMEDCT"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Infer SNOMEDCT"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Text",
			"name": "Text",
			"type": "string",
			"default": "",
			"description": " The input text to be analyzed using InferSNOMEDCT. The text should be a string with 1 to 10000 characters. ",
			"routing": {
				"send": {
					"property": "Text",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Infer SNOMEDCT"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Infer SNOMEDCT"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=ComprehendMedical_20181030.ListEntitiesDetectionV2Jobs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Entities Detection V 2 Jobs"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "ComprehendMedical_20181030.ListEntitiesDetectionV2Jobs",
			"type": "options",
			"options": [
				{
					"name": "Comprehend Medical 20181030 List Entities Detection V 2 Jobs",
					"value": "ComprehendMedical_20181030.ListEntitiesDetectionV2Jobs"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Entities Detection V 2 Jobs"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "Filter",
			"type": "json",
			"default": "{\n  \"JobStatus\": {},\n  \"SubmitTimeBefore\": {},\n  \"SubmitTimeAfter\": {}\n}",
			"description": "Filters the jobs that are returned. You can filter jobs based on their names, status, or the date and time that they were submitted. You can only set one filter at a time.",
			"routing": {
				"send": {
					"property": "Filter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Entities Detection V 2 Jobs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "Identifies the next page of results to return.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Entities Detection V 2 Jobs"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return in each page. The default is 100.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Entities Detection V 2 Jobs"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Entities Detection V 2 Jobs"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=ComprehendMedical_20181030.ListICD10CMInferenceJobs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List ICD 10 CM Inference Jobs"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "ComprehendMedical_20181030.ListICD10CMInferenceJobs",
			"type": "options",
			"options": [
				{
					"name": "Comprehend Medical 20181030 List ICD 10 CM Inference Jobs",
					"value": "ComprehendMedical_20181030.ListICD10CMInferenceJobs"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List ICD 10 CM Inference Jobs"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "Filter",
			"type": "json",
			"default": "{\n  \"JobStatus\": {},\n  \"SubmitTimeBefore\": {},\n  \"SubmitTimeAfter\": {}\n}",
			"description": "Filters the jobs that are returned. You can filter jobs based on their names, status, or the date and time that they were submitted. You can only set one filter at a time.",
			"routing": {
				"send": {
					"property": "Filter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List ICD 10 CM Inference Jobs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "Identifies the next page of results to return.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List ICD 10 CM Inference Jobs"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return in each page. The default is 100.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List ICD 10 CM Inference Jobs"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List ICD 10 CM Inference Jobs"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=ComprehendMedical_20181030.ListPHIDetectionJobs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List PHI Detection Jobs"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "ComprehendMedical_20181030.ListPHIDetectionJobs",
			"type": "options",
			"options": [
				{
					"name": "Comprehend Medical 20181030 List PHI Detection Jobs",
					"value": "ComprehendMedical_20181030.ListPHIDetectionJobs"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List PHI Detection Jobs"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "Filter",
			"type": "json",
			"default": "{\n  \"JobStatus\": {},\n  \"SubmitTimeBefore\": {},\n  \"SubmitTimeAfter\": {}\n}",
			"description": "Filters the jobs that are returned. You can filter jobs based on their names, status, or the date and time that they were submitted. You can only set one filter at a time.",
			"routing": {
				"send": {
					"property": "Filter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List PHI Detection Jobs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "Identifies the next page of results to return.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List PHI Detection Jobs"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return in each page. The default is 100.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List PHI Detection Jobs"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List PHI Detection Jobs"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=ComprehendMedical_20181030.ListRxNormInferenceJobs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Rx Norm Inference Jobs"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "ComprehendMedical_20181030.ListRxNormInferenceJobs",
			"type": "options",
			"options": [
				{
					"name": "Comprehend Medical 20181030 List Rx Norm Inference Jobs",
					"value": "ComprehendMedical_20181030.ListRxNormInferenceJobs"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Rx Norm Inference Jobs"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "Filter",
			"type": "json",
			"default": "{\n  \"JobStatus\": {},\n  \"SubmitTimeBefore\": {},\n  \"SubmitTimeAfter\": {}\n}",
			"description": "Filters the jobs that are returned. You can filter jobs based on their names, status, or the date and time that they were submitted. You can only set one filter at a time.",
			"routing": {
				"send": {
					"property": "Filter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Rx Norm Inference Jobs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "Identifies the next page of results to return.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Rx Norm Inference Jobs"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "Identifies the next page of results to return.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Rx Norm Inference Jobs"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Rx Norm Inference Jobs"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=ComprehendMedical_20181030.ListSNOMEDCTInferenceJobs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List SNOMEDCT Inference Jobs"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "ComprehendMedical_20181030.ListSNOMEDCTInferenceJobs",
			"type": "options",
			"options": [
				{
					"name": "Comprehend Medical 20181030 List SNOMEDCT Inference Jobs",
					"value": "ComprehendMedical_20181030.ListSNOMEDCTInferenceJobs"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List SNOMEDCT Inference Jobs"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "Filter",
			"type": "json",
			"default": "{\n  \"JobStatus\": {},\n  \"SubmitTimeBefore\": {},\n  \"SubmitTimeAfter\": {}\n}",
			"description": "Provides information for filtering a list of detection jobs.",
			"routing": {
				"send": {
					"property": "Filter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List SNOMEDCT Inference Jobs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": " Identifies the next page of InferSNOMEDCT results to return. ",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List SNOMEDCT Inference Jobs"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": " The maximum number of results to return in each page. The default is 100. ",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List SNOMEDCT Inference Jobs"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List SNOMEDCT Inference Jobs"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=ComprehendMedical_20181030.StartEntitiesDetectionV2Job",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Entities Detection V 2 Job"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "ComprehendMedical_20181030.StartEntitiesDetectionV2Job",
			"type": "options",
			"options": [
				{
					"name": "Comprehend Medical 20181030 Start Entities Detection V 2 Job",
					"value": "ComprehendMedical_20181030.StartEntitiesDetectionV2Job"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Entities Detection V 2 Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Input Data Config",
			"name": "InputDataConfig",
			"type": "json",
			"default": "{\n  \"S3Key\": {}\n}",
			"description": "The input configuration that specifies the format and location of the input data for the job.",
			"routing": {
				"send": {
					"property": "InputDataConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Entities Detection V 2 Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Output Data Config",
			"name": "OutputDataConfig",
			"type": "json",
			"default": "{\n  \"S3Key\": {}\n}",
			"description": "The output configuration that specifies where to send the output files.",
			"routing": {
				"send": {
					"property": "OutputDataConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Entities Detection V 2 Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Data Access Role Arn",
			"name": "DataAccessRoleArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that grants Comprehend Medical; read access to your input data. For more information, see <a href=\"https://docs.aws.amazon.com/comprehend/latest/dg/access-control-managing-permissions-med.html#auth-role-permissions-med\"> Role-Based Permissions Required for Asynchronous Operations</a>.",
			"routing": {
				"send": {
					"property": "DataAccessRoleArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Entities Detection V 2 Job"
					]
				}
			}
		},
		{
			"displayName": "Job Name",
			"name": "JobName",
			"type": "string",
			"default": "",
			"description": "The identifier of the job.",
			"routing": {
				"send": {
					"property": "JobName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Entities Detection V 2 Job"
					]
				}
			}
		},
		{
			"displayName": "Client Request Token",
			"name": "ClientRequestToken",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the request. If you don't set the client request token, Comprehend Medical; generates one for you.",
			"routing": {
				"send": {
					"property": "ClientRequestToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Entities Detection V 2 Job"
					]
				}
			}
		},
		{
			"displayName": "KMS Key",
			"name": "KMSKey",
			"type": "string",
			"default": "",
			"description": "An AWS Key Management Service key to encrypt your output files. If you do not specify a key, the files are written in plain text.",
			"routing": {
				"send": {
					"property": "KMSKey",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Entities Detection V 2 Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Language Code",
			"name": "LanguageCode",
			"type": "options",
			"default": "en",
			"description": "The language of the input documents. All documents must be in the same language. Comprehend Medical; processes files in US English (en).",
			"options": [
				{
					"name": "En",
					"value": "en"
				}
			],
			"routing": {
				"send": {
					"property": "LanguageCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Entities Detection V 2 Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Entities Detection V 2 Job"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=ComprehendMedical_20181030.StartICD10CMInferenceJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start ICD 10 CM Inference Job"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "ComprehendMedical_20181030.StartICD10CMInferenceJob",
			"type": "options",
			"options": [
				{
					"name": "Comprehend Medical 20181030 Start ICD 10 CM Inference Job",
					"value": "ComprehendMedical_20181030.StartICD10CMInferenceJob"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start ICD 10 CM Inference Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Input Data Config",
			"name": "InputDataConfig",
			"type": "json",
			"default": "{\n  \"S3Key\": {}\n}",
			"description": "Specifies the format and location of the input data for the job.",
			"routing": {
				"send": {
					"property": "InputDataConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start ICD 10 CM Inference Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Output Data Config",
			"name": "OutputDataConfig",
			"type": "json",
			"default": "{\n  \"S3Key\": {}\n}",
			"description": "Specifies where to send the output files.",
			"routing": {
				"send": {
					"property": "OutputDataConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start ICD 10 CM Inference Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Data Access Role Arn",
			"name": "DataAccessRoleArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that grants Comprehend Medical; read access to your input data. For more information, see <a href=\"https://docs.aws.amazon.com/comprehend/latest/dg/access-control-managing-permissions-med.html#auth-role-permissions-med\"> Role-Based Permissions Required for Asynchronous Operations</a>.",
			"routing": {
				"send": {
					"property": "DataAccessRoleArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start ICD 10 CM Inference Job"
					]
				}
			}
		},
		{
			"displayName": "Job Name",
			"name": "JobName",
			"type": "string",
			"default": "",
			"description": "The identifier of the job.",
			"routing": {
				"send": {
					"property": "JobName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start ICD 10 CM Inference Job"
					]
				}
			}
		},
		{
			"displayName": "Client Request Token",
			"name": "ClientRequestToken",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the request. If you don't set the client request token, Comprehend Medical; generates one.",
			"routing": {
				"send": {
					"property": "ClientRequestToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start ICD 10 CM Inference Job"
					]
				}
			}
		},
		{
			"displayName": "KMS Key",
			"name": "KMSKey",
			"type": "string",
			"default": "",
			"description": "An AWS Key Management Service key to encrypt your output files. If you do not specify a key, the files are written in plain text.",
			"routing": {
				"send": {
					"property": "KMSKey",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start ICD 10 CM Inference Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Language Code",
			"name": "LanguageCode",
			"type": "options",
			"default": "en",
			"description": "The language of the input documents. All documents must be in the same language.",
			"options": [
				{
					"name": "En",
					"value": "en"
				}
			],
			"routing": {
				"send": {
					"property": "LanguageCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start ICD 10 CM Inference Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start ICD 10 CM Inference Job"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=ComprehendMedical_20181030.StartPHIDetectionJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start PHI Detection Job"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "ComprehendMedical_20181030.StartPHIDetectionJob",
			"type": "options",
			"options": [
				{
					"name": "Comprehend Medical 20181030 Start PHI Detection Job",
					"value": "ComprehendMedical_20181030.StartPHIDetectionJob"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start PHI Detection Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Input Data Config",
			"name": "InputDataConfig",
			"type": "json",
			"default": "{\n  \"S3Key\": {}\n}",
			"description": "Specifies the format and location of the input data for the job.",
			"routing": {
				"send": {
					"property": "InputDataConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start PHI Detection Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Output Data Config",
			"name": "OutputDataConfig",
			"type": "json",
			"default": "{\n  \"S3Key\": {}\n}",
			"description": "Specifies where to send the output files.",
			"routing": {
				"send": {
					"property": "OutputDataConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start PHI Detection Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Data Access Role Arn",
			"name": "DataAccessRoleArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that grants Comprehend Medical; read access to your input data. For more information, see <a href=\"https://docs.aws.amazon.com/comprehend/latest/dg/access-control-managing-permissions-med.html#auth-role-permissions-med\"> Role-Based Permissions Required for Asynchronous Operations</a>.",
			"routing": {
				"send": {
					"property": "DataAccessRoleArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start PHI Detection Job"
					]
				}
			}
		},
		{
			"displayName": "Job Name",
			"name": "JobName",
			"type": "string",
			"default": "",
			"description": "The identifier of the job.",
			"routing": {
				"send": {
					"property": "JobName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start PHI Detection Job"
					]
				}
			}
		},
		{
			"displayName": "Client Request Token",
			"name": "ClientRequestToken",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the request. If you don't set the client request token, Comprehend Medical; generates one.",
			"routing": {
				"send": {
					"property": "ClientRequestToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start PHI Detection Job"
					]
				}
			}
		},
		{
			"displayName": "KMS Key",
			"name": "KMSKey",
			"type": "string",
			"default": "",
			"description": "An AWS Key Management Service key to encrypt your output files. If you do not specify a key, the files are written in plain text.",
			"routing": {
				"send": {
					"property": "KMSKey",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start PHI Detection Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Language Code",
			"name": "LanguageCode",
			"type": "options",
			"default": "en",
			"description": "The language of the input documents. All documents must be in the same language.",
			"options": [
				{
					"name": "En",
					"value": "en"
				}
			],
			"routing": {
				"send": {
					"property": "LanguageCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start PHI Detection Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start PHI Detection Job"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=ComprehendMedical_20181030.StartRxNormInferenceJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Rx Norm Inference Job"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "ComprehendMedical_20181030.StartRxNormInferenceJob",
			"type": "options",
			"options": [
				{
					"name": "Comprehend Medical 20181030 Start Rx Norm Inference Job",
					"value": "ComprehendMedical_20181030.StartRxNormInferenceJob"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Rx Norm Inference Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Input Data Config",
			"name": "InputDataConfig",
			"type": "json",
			"default": "{\n  \"S3Key\": {}\n}",
			"description": "Specifies the format and location of the input data for the job.",
			"routing": {
				"send": {
					"property": "InputDataConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Rx Norm Inference Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Output Data Config",
			"name": "OutputDataConfig",
			"type": "json",
			"default": "{\n  \"S3Key\": {}\n}",
			"description": "Specifies where to send the output files.",
			"routing": {
				"send": {
					"property": "OutputDataConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Rx Norm Inference Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Data Access Role Arn",
			"name": "DataAccessRoleArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that grants Comprehend Medical; read access to your input data. For more information, see <a href=\"https://docs.aws.amazon.com/comprehend/latest/dg/access-control-managing-permissions-med.html#auth-role-permissions-med\"> Role-Based Permissions Required for Asynchronous Operations</a>.",
			"routing": {
				"send": {
					"property": "DataAccessRoleArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Rx Norm Inference Job"
					]
				}
			}
		},
		{
			"displayName": "Job Name",
			"name": "JobName",
			"type": "string",
			"default": "",
			"description": "The identifier of the job.",
			"routing": {
				"send": {
					"property": "JobName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Rx Norm Inference Job"
					]
				}
			}
		},
		{
			"displayName": "Client Request Token",
			"name": "ClientRequestToken",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the request. If you don't set the client request token, Comprehend Medical; generates one.",
			"routing": {
				"send": {
					"property": "ClientRequestToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Rx Norm Inference Job"
					]
				}
			}
		},
		{
			"displayName": "KMS Key",
			"name": "KMSKey",
			"type": "string",
			"default": "",
			"description": "An AWS Key Management Service key to encrypt your output files. If you do not specify a key, the files are written in plain text.",
			"routing": {
				"send": {
					"property": "KMSKey",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Rx Norm Inference Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Language Code",
			"name": "LanguageCode",
			"type": "options",
			"default": "en",
			"description": "The language of the input documents. All documents must be in the same language.",
			"options": [
				{
					"name": "En",
					"value": "en"
				}
			],
			"routing": {
				"send": {
					"property": "LanguageCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Rx Norm Inference Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Rx Norm Inference Job"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=ComprehendMedical_20181030.StartSNOMEDCTInferenceJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start SNOMEDCT Inference Job"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "ComprehendMedical_20181030.StartSNOMEDCTInferenceJob",
			"type": "options",
			"options": [
				{
					"name": "Comprehend Medical 20181030 Start SNOMEDCT Inference Job",
					"value": "ComprehendMedical_20181030.StartSNOMEDCTInferenceJob"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start SNOMEDCT Inference Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Input Data Config",
			"name": "InputDataConfig",
			"type": "json",
			"default": "{\n  \"S3Key\": {}\n}",
			"description": "The input properties for an entities detection job. This includes the name of the S3 bucket and the path to the files to be analyzed. ",
			"routing": {
				"send": {
					"property": "InputDataConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start SNOMEDCT Inference Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Output Data Config",
			"name": "OutputDataConfig",
			"type": "json",
			"default": "{\n  \"S3Key\": {}\n}",
			"description": "The output properties for a detection job.",
			"routing": {
				"send": {
					"property": "OutputDataConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start SNOMEDCT Inference Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Data Access Role Arn",
			"name": "DataAccessRoleArn",
			"type": "string",
			"default": "",
			"description": " The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that grants Amazon Comprehend Medical read access to your input data. ",
			"routing": {
				"send": {
					"property": "DataAccessRoleArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start SNOMEDCT Inference Job"
					]
				}
			}
		},
		{
			"displayName": "Job Name",
			"name": "JobName",
			"type": "string",
			"default": "",
			"description": " The user generated name the asynchronous InferSNOMEDCT job. ",
			"routing": {
				"send": {
					"property": "JobName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start SNOMEDCT Inference Job"
					]
				}
			}
		},
		{
			"displayName": "Client Request Token",
			"name": "ClientRequestToken",
			"type": "string",
			"default": "",
			"description": " A unique identifier for the request. If you don't set the client request token, Amazon Comprehend Medical generates one. ",
			"routing": {
				"send": {
					"property": "ClientRequestToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start SNOMEDCT Inference Job"
					]
				}
			}
		},
		{
			"displayName": "KMS Key",
			"name": "KMSKey",
			"type": "string",
			"default": "",
			"description": " An AWS Key Management Service key used to encrypt your output files. If you do not specify a key, the files are written in plain text. ",
			"routing": {
				"send": {
					"property": "KMSKey",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start SNOMEDCT Inference Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Language Code",
			"name": "LanguageCode",
			"type": "options",
			"default": "en",
			"description": " The language of the input documents. All documents must be in the same language. ",
			"options": [
				{
					"name": "En",
					"value": "en"
				}
			],
			"routing": {
				"send": {
					"property": "LanguageCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start SNOMEDCT Inference Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start SNOMEDCT Inference Job"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=ComprehendMedical_20181030.StopEntitiesDetectionV2Job",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Entities Detection V 2 Job"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "ComprehendMedical_20181030.StopEntitiesDetectionV2Job",
			"type": "options",
			"options": [
				{
					"name": "Comprehend Medical 20181030 Stop Entities Detection V 2 Job",
					"value": "ComprehendMedical_20181030.StopEntitiesDetectionV2Job"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Entities Detection V 2 Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Job Id",
			"name": "JobId",
			"type": "string",
			"default": "",
			"description": "The identifier of the medical entities job to stop.",
			"routing": {
				"send": {
					"property": "JobId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Entities Detection V 2 Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Entities Detection V 2 Job"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=ComprehendMedical_20181030.StopICD10CMInferenceJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop ICD 10 CM Inference Job"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "ComprehendMedical_20181030.StopICD10CMInferenceJob",
			"type": "options",
			"options": [
				{
					"name": "Comprehend Medical 20181030 Stop ICD 10 CM Inference Job",
					"value": "ComprehendMedical_20181030.StopICD10CMInferenceJob"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop ICD 10 CM Inference Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Job Id",
			"name": "JobId",
			"type": "string",
			"default": "",
			"description": "The identifier of the job.",
			"routing": {
				"send": {
					"property": "JobId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop ICD 10 CM Inference Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop ICD 10 CM Inference Job"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=ComprehendMedical_20181030.StopPHIDetectionJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop PHI Detection Job"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "ComprehendMedical_20181030.StopPHIDetectionJob",
			"type": "options",
			"options": [
				{
					"name": "Comprehend Medical 20181030 Stop PHI Detection Job",
					"value": "ComprehendMedical_20181030.StopPHIDetectionJob"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop PHI Detection Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Job Id",
			"name": "JobId",
			"type": "string",
			"default": "",
			"description": "The identifier of the PHI detection job to stop.",
			"routing": {
				"send": {
					"property": "JobId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop PHI Detection Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop PHI Detection Job"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=ComprehendMedical_20181030.StopRxNormInferenceJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Rx Norm Inference Job"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "ComprehendMedical_20181030.StopRxNormInferenceJob",
			"type": "options",
			"options": [
				{
					"name": "Comprehend Medical 20181030 Stop Rx Norm Inference Job",
					"value": "ComprehendMedical_20181030.StopRxNormInferenceJob"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Rx Norm Inference Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Job Id",
			"name": "JobId",
			"type": "string",
			"default": "",
			"description": "The identifier of the job.",
			"routing": {
				"send": {
					"property": "JobId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Rx Norm Inference Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Rx Norm Inference Job"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=ComprehendMedical_20181030.StopSNOMEDCTInferenceJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop SNOMEDCT Inference Job"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "ComprehendMedical_20181030.StopSNOMEDCTInferenceJob",
			"type": "options",
			"options": [
				{
					"name": "Comprehend Medical 20181030 Stop SNOMEDCT Inference Job",
					"value": "ComprehendMedical_20181030.StopSNOMEDCTInferenceJob"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop SNOMEDCT Inference Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Job Id",
			"name": "JobId",
			"type": "string",
			"default": "",
			"description": " The job id of the asynchronous InferSNOMEDCT job to be stopped. ",
			"routing": {
				"send": {
					"property": "JobId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop SNOMEDCT Inference Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop SNOMEDCT Inference Job"
					]
				}
			}
		},
];
