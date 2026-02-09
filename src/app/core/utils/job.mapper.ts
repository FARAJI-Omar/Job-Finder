import { Job, UsaJobsItem } from "../models/Job";

export const mapUsaJobsItemToJob = (item: UsaJobsItem): Job => {
  const descriptor  = item.MatchedObjectDescriptor;
  const pay = descriptor.PositionRemuneration?.[0];

  return {
    id: item.MatchedObjectId,
    title: descriptor.PositionTitle ?? '',
    company: descriptor.OrganizationName ?? '',
    location: descriptor.PositionLocationDisplay ?? '',
    date: descriptor.PublicationStartDate ?? '',
    description: descriptor.UserArea?.Details?.JobSummary ?? descriptor.QualificationSummary ?? '',
    minSalary: pay?.MinimumRange,
    maxSalary: pay?.MaximumRange,
    url: descriptor.PositionURI ?? '',
    QualificationSummary: descriptor.QualificationSummary,
    apiSource: 'USA Jobs API',
    isFavorite: false,
    isApplied: false
  };
};